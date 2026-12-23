import { tick, untrack } from 'svelte';

import { AnimationEffect } from '@/shared/enums';
import { useTransitionDelay } from '@/shared/lib/transition-delay';

import { BordaScrollAppearance, BordaTooltipTransition } from '../../modules';
import {
	INITIAL_REVEAL_SETTLE_FRAMES,
	REVEAL_SETTLE_FRAMES,
	TOOLTIP_EXIT_FALLBACK_PADDING
} from '../constants';

import type {
	BordaDisplayedState,
	UseBordaTransitionProps,
	UseBordaTransitionReturns
} from '../types/transition';

/**
 * Coordinates the tour's step transitions, initial reveal, overlay delay,
 * and auto-scroll so the outgoing card settles cleanly in place, scroll and
 * spotlight move together in lockstep, and the incoming card never flashes.
 *
 * @param props - Reactive getters for config, controller, scroll, animation, and tooltip ref.
 * @returns Reactive `displayed` snapshot, `isHidden`/`hasGlide` flags, and `handleExitComplete`.
 */
export default function useBordaTransition({
	getConfig,
	getController,
	getScroll,
	getAnimation,
	getTourTooltip
}: UseBordaTransitionProps): UseBordaTransitionReturns {
	/**
	 * Keeps the tooltip hidden on initial mount until layout commits and a clean
	 * frame is ready, so enter animations play smoothly across all modes (`fade`,
	 * `glide`, `during-scroll`) instead of losing frames to mount layout work.
	 */
	let isInitialRevealPending = $state(true);

	/** Latches hidden across the async gap before `scroll.isScrolling` takes over. */
	let isScrollPending = $state(true);

	let revealFrameId: number | null = null;

	let isWaitingOnReveal = true;

	/** Seeded once from the initial step so the first render has content. */
	let displayed = $state.raw<BordaDisplayedState>({
		step: untrack(() => getController().step),
		target: untrack(() => getController().currentTarget),
		currentStep: untrack(() => getController().currentStep),
		config: untrack(() => getConfig())
	});

	/** Keeps the step-settling window open while the spotlight morphs to `displayed.target`. */
	const overlayTransition = useTransitionDelay({
		getTrigger: () => displayed.target,
		getDuration: () => overlayTransitionDuration
	});

	const config = $derived(getConfig());

	const controller = $derived(getController());

	const scroll = $derived(getScroll());

	const animation = $derived(getAnimation());

	const isAnimated = $derived(animation.isEnabled);

	const isVisibilityHidden = $derived(Boolean(config.visibility?.isHidden));

	const overlayProps = $derived(displayed.config.tourOverlay);

	const tooltipProps = $derived(displayed.config.tourTooltip);

	const overlayTransitionDuration = $derived(resolveOverlayTransitionDuration());

	const tooltipExitDuration = $derived(resolveTooltipExitDuration());

	const isDefaultGlide = $derived(animation.tooltip.transition === BordaTooltipTransition.GLIDE);

	const hasGlide = $derived(resolveHasGlide());

	/** Reveals the incoming tooltip in parallel with auto-scroll instead of waiting for scroll end. */
	const isShownOnScroll = $derived(
		animation.tooltip.appearance === BordaScrollAppearance.DURING_SCROLL
	);

	/** Whether step reveals wait for scroll and spotlight transitions to finish before showing. */
	const isWaitingForStepSettle = $derived(!hasGlide && !isShownOnScroll);

	const isStepChanging = $derived(
		displayed.currentStep !== controller.currentStep ||
			displayed.target !== controller.currentTarget
	);

	const isDisplayChanged = $derived(
		isStepChanging || displayed.step !== controller.step || displayed.config !== config
	);

	const isStepSettling = $derived(
		isStepChanging || scroll.isScrolling || overlayTransition.isActive || isScrollPending
	);

	const isHiddenDuringStep = $derived(isWaitingForStepSettle && isStepSettling);

	const isTooltipHidden = $derived(
		isVisibilityHidden || isInitialRevealPending || isHiddenDuringStep
	);

	/**
	 * Keep the tooltip hidden when visibility is hidden (so Close/Finish plays its
	 * exit animation), while initial layout settles, and during fade + after-scroll
	 * step transitions.
	 */
	const isHidden = $derived(isAnimated && isTooltipHidden);

	/** Defers swapping `displayed` while an outgoing tooltip exit animation is playing. */
	const isSwapDeferred = $derived(isHidden && tooltipExitDuration > 0);

	/** Value-deduped scroll triggers: auto-scroll starts in sync with `displayed` swap. */
	const scrollStep = $derived(displayed.currentStep);

	const scrollTarget = $derived(displayed.target);

	/** Resolves the active spotlight transition duration, or `0` when overlay animations are off. */
	function resolveOverlayTransitionDuration(): number {
		if (!isAnimated || overlayProps === false) return 0;
		if (overlayProps?.isAnimated === false || overlayProps?.animation === false) return 0;

		const resolved = overlayProps?.animation ?? animation.overlay;

		return resolved.transitionDuration;
	}

	/** Resolves the outgoing tooltip exit duration, or `0` when exit animations are off. */
	function resolveTooltipExitDuration(): number {
		if (!isAnimated || tooltipProps === false || tooltipProps?.animation === false) {
			return 0;
		}

		const resolved = tooltipProps?.animation ?? animation.tooltip;

		if (resolved.exit === AnimationEffect.NONE) return 0;

		return Math.max(0, resolved.exitDuration);
	}

	/** Resolves whether smooth CSS coordinate gliding is enabled for the displayed tooltip. */
	function resolveHasGlide(): boolean {
		if (tooltipProps === false) return false;

		return tooltipProps?.hasGlide ?? isDefaultGlide;
	}

	/** Reads the live tooltip bounding rect for union target+tooltip scrolling. */
	function resolveTooltipScrollRect() {
		return getTourTooltip()?.getResolvedRect() ?? null;
	}

	/** Picks the paint-frame settle count for initial mount vs subsequent step transitions. */
	function resolveRevealSettleFrames(): number {
		if (isInitialRevealPending) return INITIAL_REVEAL_SETTLE_FRAMES;

		return REVEAL_SETTLE_FRAMES;
	}

	/** Cancels any pending rAF scheduled to release the tooltip reveal latch. */
	function cancelRevealFrame() {
		if (revealFrameId === null) return;

		cancelAnimationFrame(revealFrameId);
		revealFrameId = null;
	}

	/** Steps through `remaining` animation frames before resolving. */
	function requestRevealFrame(remaining: number, resolve: () => void) {
		revealFrameId = requestAnimationFrame(() => {
			if (remaining > 1) {
				requestRevealFrame(remaining - 1, resolve);
				return;
			}

			revealFrameId = null;
			resolve();
		});
	}

	/** Waits `remaining` paint frames so layout settles before starting the CSS enter animation. */
	function waitFrames(remaining: number): Promise<void> {
		cancelRevealFrame();

		return new Promise((resolve) => {
			requestRevealFrame(remaining, resolve);
		});
	}

	/**
	 * Snapshots the live step/target/config into `displayed`.
	 *
	 * Latches `isScrollPending` synchronously on step changes so `isHidden`
	 * never blips `false` during `$effect.pre` before the scroll effect runs.
	 */
	function swapDisplayed() {
		if (isVisibilityHidden || !isDisplayChanged) return;

		if (isStepChanging) {
			isScrollPending = true;
		}

		displayed = {
			step: controller.step,
			target: controller.currentTarget,
			currentStep: controller.currentStep,
			config: config
		};
	}

	/** Swap to the incoming step the moment the outgoing tooltip's exit animation settles. */
	function handleExitComplete() {
		if (isHidden) swapDisplayed();
	}

	/** Scrolls the step into view and releases the reveal/scroll latches once layout settles. */
	async function revealStep(
		target: HTMLElement | null,
		isWaitingForScroll: boolean,
		isCancelled: () => boolean
	) {
		await tick();

		if (isCancelled()) return;

		const scrollPromise = scroll.scrollTo(target, resolveTooltipScrollRect());
		const settleFrames = resolveRevealSettleFrames();

		if (isWaitingForScroll) {
			await scrollPromise;

			if (isCancelled()) return;

			await waitFrames(settleFrames);

			if (isCancelled()) return;

			isInitialRevealPending = false;
			isScrollPending = false;
			return;
		}

		await waitFrames(settleFrames);

		if (isCancelled()) return;

		isInitialRevealPending = false;

		await scrollPromise;

		if (isCancelled()) return;

		isScrollPending = false;
	}

	$effect.pre(() => {
		isWaitingOnReveal = isWaitingForStepSettle;

		if (isVisibilityHidden || !isDisplayChanged || isSwapDeferred) return;

		swapDisplayed();
	});

	$effect(() => {
		/** Skip auto-scroll to the step target while the widget is hidden. */
		if (isVisibilityHidden) return;

		void scrollStep;

		const target = scrollTarget;

		let isCancelled = false;

		isScrollPending = true;

		void revealStep(target, isWaitingOnReveal, () => isCancelled);

		return () => {
			isCancelled = true;
			cancelRevealFrame();
		};
	});

	$effect(() => {
		if (isVisibilityHidden || !isDisplayChanged || !isSwapDeferred) return;

		/**
		 * Fallback for when {@link handleExitComplete}'s `animationend` never
		 * fires; padded past `exitDuration` so it doesn't preempt the exit animation.
		 */
		const timeoutId = setTimeout(
			swapDisplayed,
			tooltipExitDuration + TOOLTIP_EXIT_FALLBACK_PADDING
		);

		return () => clearTimeout(timeoutId);
	});

	return {
		get displayed() {
			return displayed;
		},
		get isHidden() {
			return isHidden;
		},
		get hasGlide() {
			return hasGlide;
		},
		handleExitComplete
	};
}
