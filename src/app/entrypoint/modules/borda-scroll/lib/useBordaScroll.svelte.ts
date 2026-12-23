import { useAxisTarget } from '@/shared/lib/axis-target';
import { useScrollEasing } from '@/shared/lib/scroll-easing';
import { isBrowser, resolveIsAnimationEnabled } from '@/shared/utils';

import { DEFAULT_SCROLL_CONFIG, SCROLL_INITIAL_FRAME_MS } from '../constants';

import type { UseBordaConfigReturns } from '../../../model';
import type {
	BordaActiveScrollAnimation,
	BordaScrollConfig,
	BordaScrollRect,
	UseBordaScrollReturns
} from '../types';

/**
 * Manages the scroll feature that smoothly follows the active tour step.
 *
 * Uses a custom rAF animation so `duration`, `easing` and `offset` are fully
 * configurable. Setting `scroll: false` makes `scrollTo` a no-op. Disabling
 * animations globally (`animation: false` or `animation.isEnabled: false`)
 * keeps the scroll itself but turns it into an instant jump.
 *
 * @param config - The reactive config store.
 * @returns Methods to apply initial state, and a reactive scroll API.
 */
export default function useBordaScroll(config: UseBordaConfigReturns): UseBordaScrollReturns {
	let isScrolling = $state(false);

	let activeAnimation: BordaActiveScrollAnimation | null = null;

	let scrollToken = 0;

	const scrollEasing = useScrollEasing({ getEasing: () => scrollConfig.easing });

	const axisTarget = useAxisTarget();

	const rawScrollConfig = $derived(config.getConfig().scroll);

	const isScrollEnabled = $derived(rawScrollConfig !== false);

	const scrollOverrides = $derived(rawScrollConfig || {});

	const scrollConfig = $derived(mergeScrollConfig(scrollOverrides));

	const animation = $derived(config.getConfig().animation);

	const isAnimationEnabled = $derived(resolveIsAnimationEnabled(animation));

	/** The global animation switch is the master one — when off, the scroll jumps instantly. */
	const effectiveDuration = $derived(isAnimationEnabled ? scrollConfig.duration : 0);

	const isLocked = $derived(isScrollEnabled && scrollConfig.isLocked);

	function mergeScrollConfig(overrides: Partial<BordaScrollConfig>): BordaScrollConfig {
		return {
			...DEFAULT_SCROLL_CONFIG,
			...overrides,
			offset: {
				...DEFAULT_SCROLL_CONFIG.offset,
				...(overrides.offset ?? {})
			}
		};
	}

	/**
	 * Builds the smallest viewport-relative rect containing the target and,
	 * when present, the tooltip pointing at it.
	 *
	 * Prefers the union of target + tooltip so both end up visible. But when that
	 * union is larger than the viewport — typically a very tall target — aligning
	 * it just centers the target and pushes the tooltip (which carries the step's
	 * controls) off-screen. In that case it falls back to revealing the tooltip
	 * alone, since the tooltip is the part the user must reach.
	 *
	 * @param target - The step's target element.
	 * @param tooltipRect - The tooltip's resolved viewport rect, or `null` if not yet known.
	 * @returns The rect to scroll into view, in viewport coordinates.
	 */
	function buildBoundingRect(
		target: HTMLElement,
		tooltipRect: BordaScrollRect | null
	): BordaScrollRect {
		const a = target.getBoundingClientRect();

		if (!tooltipRect) {
			return { top: a.top, left: a.left, width: a.width, height: a.height };
		}

		const top = Math.min(a.top, tooltipRect.top);
		const left = Math.min(a.left, tooltipRect.left);
		const right = Math.max(a.right, tooltipRect.left + tooltipRect.width);
		const bottom = Math.max(a.bottom, tooltipRect.top + tooltipRect.height);

		const union = { top, left, width: right - left, height: bottom - top };

		if (union.height > window.innerHeight || union.width > window.innerWidth) {
			return tooltipRect;
		}

		return union;
	}

	/**
	 * Tests whether a viewport-relative rect already sits fully inside the viewport.
	 *
	 * @param rect - The rect to test.
	 * @returns `true` when no scroll is needed to reveal it.
	 */
	function isRectFullyVisible(rect: BordaScrollRect): boolean {
		return (
			rect.top >= 0 &&
			rect.left >= 0 &&
			rect.top + rect.height <= window.innerHeight &&
			rect.left + rect.width <= window.innerWidth
		);
	}

	/**
	 * Resolves the scroll destination that brings the given rect into view per
	 * the configured `block`/`inline` alignment.
	 *
	 * @param rect - The rect to reveal (from {@link buildBoundingRect}), in viewport coordinates.
	 * @returns The destination document scroll offsets.
	 */
	function resolveScrollTargets(rect: BordaScrollRect): { targetX: number; targetY: number } {
		const horizontalOptions = {
			alignment: scrollConfig.inline,
			viewport: {
				scroll: window.scrollX,
				size: window.innerWidth
			},
			element: {
				start: rect.left,
				size: rect.width
			}
		};

		const verticalOptions = {
			alignment: scrollConfig.block,
			viewport: {
				scroll: window.scrollY,
				size: window.innerHeight
			},
			element: {
				start: rect.top,
				size: rect.height
			}
		};

		const resolvedX = axisTarget.resolve(horizontalOptions) + (scrollConfig.offset.x ?? 0);
		const resolvedY = axisTarget.resolve(verticalOptions) + (scrollConfig.offset.y ?? 0);

		return {
			targetX: Math.max(0, resolvedX),
			targetY: Math.max(0, resolvedY)
		};
	}

	/** Scrolls the window immediately, bypassing host-page `scroll-behavior: smooth`. */
	function scrollWindow(left: number, top: number) {
		window.scrollTo({ left, top, behavior: 'instant' });
	}

	function cancelActiveAnimation() {
		activeAnimation?.cancel();
		activeAnimation = null;
	}

	/** Swallows user-initiated scroll gestures while leaving programmatic `scrollTo` intact. */
	function preventScroll(event: Event) {
		event.preventDefault();
	}

	function lockScroll() {
		if (!isBrowser) return;

		window.addEventListener('wheel', preventScroll, { passive: false });
		window.addEventListener('touchmove', preventScroll, { passive: false });
	}

	function unlockScroll() {
		if (!isBrowser) return;

		window.removeEventListener('wheel', preventScroll);
		window.removeEventListener('touchmove', preventScroll);
	}

	/**
	 * Runs the rAF-based scroll animation.
	 *
	 * Registers a cancel handle in {@link activeAnimation}; calling it aborts
	 * the rAF chain and resolves the promise early.
	 *
	 * @param targetX - Final document x in pixels.
	 * @param targetY - Final document y in pixels.
	 * @returns Resolves when the animation completes or is cancelled.
	 */
	function runScrollAnimation(targetX: number, targetY: number): Promise<void> {
		return new Promise<void>((resolve) => {
			const startX = window.scrollX;
			const startY = window.scrollY;

			const deltaX = targetX - startX;
			const deltaY = targetY - startY;

			if (deltaX === 0 && deltaY === 0) {
				resolve();
				return;
			}

			if (effectiveDuration <= 0) {
				scrollWindow(targetX, targetY);
				resolve();

				return;
			}

			const easing = scrollEasing.easingFunction;

			let startTime: number | null = null;

			let frameId: number | null = null;

			let isCancelled = false;

			const detachUserInterrupt = () => {
				window.removeEventListener('wheel', onUserInterrupt);
				window.removeEventListener('touchstart', onUserInterrupt);
			};

			const cancel = () => {
				if (isCancelled) return;
				isCancelled = true;

				detachUserInterrupt();

				if (frameId !== null) window.cancelAnimationFrame(frameId);
				frameId = null;

				if (activeAnimation?.cancel === cancel) activeAnimation = null;

				resolve();
			};

			const onUserInterrupt = () => {
				cancel();
			};

			if (!isLocked) {
				window.addEventListener('wheel', onUserInterrupt, { passive: true });
				window.addEventListener('touchstart', onUserInterrupt, { passive: true });
			}

			activeAnimation = { cancel };

			const tick = (now: number) => {
				if (isCancelled) return;

				if (startTime === null) {
					startTime = now - Math.min(SCROLL_INITIAL_FRAME_MS, effectiveDuration);
				}

				const progress = Math.max(0, Math.min((now - startTime) / effectiveDuration, 1));
				const easedProgress = easing(progress);

				scrollWindow(startX + deltaX * easedProgress, startY + deltaY * easedProgress);

				if (progress < 1) {
					frameId = window.requestAnimationFrame(tick);
					return;
				}

				frameId = null;

				detachUserInterrupt();

				if (activeAnimation?.cancel === cancel) activeAnimation = null;

				resolve();
			};

			frameId = window.requestAnimationFrame(tick);
		});
	}

	async function scrollTo(
		target: HTMLElement | null,
		tooltipRect: BordaScrollRect | null = null
	): Promise<void> {
		if (!isBrowser || !isScrollEnabled || !target) return;

		const token = ++scrollToken;

		const rect = buildBoundingRect(target, tooltipRect);

		if (isRectFullyVisible(rect)) {
			cancelActiveAnimation();
			isScrolling = false;

			return;
		}

		const { targetX, targetY } = resolveScrollTargets(rect);

		cancelActiveAnimation();
		isScrolling = true;

		await runScrollAnimation(targetX, targetY);

		if (token === scrollToken) {
			isScrolling = false;
		}
	}

	function apply() {
		if (!isScrollEnabled) return;

		config.mergeConfig({ scroll: scrollConfig });

		if (isLocked) lockScroll();
	}

	function destroy() {
		cancelActiveAnimation();
		unlockScroll();
	}

	return {
		apply,
		destroy,
		api: {
			get isScrolling() {
				return isScrolling;
			},
			get isLocked() {
				return isLocked;
			},
			scrollTo
		}
	};
}
