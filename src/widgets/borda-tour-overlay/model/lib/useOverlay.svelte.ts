import { useScrollPosition } from '@/shared/lib/scroll-position';
import { useViewportSize } from '@/shared/lib/viewport-size';
import { isViewportAnchored } from '@/shared/utils';

import { EMPTY_OVERLAY_SPOTLIGHT, OVERLAY_INITIAL_FRAME_MS } from '../constants';
import {
	buildBackdropPath,
	interpolateAnchoredSpotlight,
	interpolateDocumentSpotlight,
	measureOverlaySize,
	measureSpotlightRect,
	readOverlayTransitionDuration,
	readOverlayTransitionEasing,
	toDocumentSpotlight,
	toViewportSpotlight
} from '../utils';

import type {
	BordaOverlayCssPosition,
	BordaOverlaySpotlightRect,
	UseOverlayProps,
	UseOverlayReturns
} from '../types';
import type {
	BordaOverlayResetOptions,
	BordaOverlaySettledGeometryOptions,
	BordaOverlaySize,
	BordaOverlaySpotlightStyle,
	BordaOverlaySpotlightTarget,
	BordaOverlayStartTransitionOptions,
	BordaOverlaySyncTargetOptions
} from '../types/internal';

/**
 * Computes the overlay backdrop with a spotlight hole cut out over the target.
 *
 * - During step transitions (`isTransitioning`): switches the SVG to a lightweight
 *   `position: fixed` viewport layer (`100vw × 100vh`) and interpolates `{ x, y, w, h, r }`
 *   per `requestAnimationFrame` against the target's live bounding rect for 60/120fps
 *   smoothness across Safari, Firefox, and Chrome without full-document SVG repaints.
 * - Once settled: hands document-flow targets back atomically to `position: absolute`
 *   in document coordinates so idle user scrolling stays compositor-locked with zero lag.
 */
export default function useOverlay({
	getTargetElement,
	getOverlayElement,
	getBackdropElement,
	getBorderRadius,
	getPadding,
	getIsAnimated
}: UseOverlayProps): UseOverlayReturns {
	let docW = $state(0);

	let docH = $state(0);

	let spotX = $state(0);

	let spotY = $state(0);

	let spotW = $state(0);

	let spotH = $state(0);

	let spotR = $state(0);

	let cssPosition = $state<BordaOverlayCssPosition>('fixed');

	let isTransitioning = $state(false);

	let isInitialized = false;

	let isViewportInitialized = false;

	let isSizeMeasured = false;

	let lastTargetWidth = 0;

	let lastTargetHeight = 0;

	let lastSpotlightStyle: BordaOverlaySpotlightStyle = { padding: 0, borderRadius: 0 };

	let currentCssPosition: BordaOverlayCssPosition = 'fixed';

	let currentSpot: BordaOverlaySpotlightRect = EMPTY_OVERLAY_SPOTLIGHT;

	let prevElement: HTMLElement | null = null;

	let isPrevAnchored = false;

	let transitionFrameId: number | null = null;

	let transitionToken = 0;

	const viewport = useViewportSize();

	const scroll = useScrollPosition();

	const target = $derived(getTargetElement());

	const isAnchored = $derived(isViewportAnchored(target));

	const padding = $derived(getPadding());

	const borderRadius = $derived(getBorderRadius());

	const isAnimated = $derived(getIsAnimated());

	const spotlight = $derived(target ? { x: spotX, y: spotY, w: spotW, h: spotH, r: spotR } : null);

	const backdropPath = $derived(buildBackdropPath(docW, docH, spotlight));

	/** Writes overlay CSS positioning mode and dimensions into reactive and snapshot state. */
	function applyLayout(position: BordaOverlayCssPosition, size: BordaOverlaySize) {
		currentCssPosition = position;
		isSizeMeasured = size.width > 0 || size.height > 0;

		cssPosition = position;
		docW = size.width;
		docH = size.height;
	}

	/** Writes a spotlight rect into reactive coordinates and the non-reactive origin snapshot. */
	function applySpot(rect: BordaOverlaySpotlightRect) {
		currentSpot = rect;

		spotX = rect.x;
		spotY = rect.y;
		spotW = rect.w;
		spotH = rect.h;
		spotR = rect.r;
	}

	/** Cancels any active rAF spotlight animation frame without snapping coordinates. */
	function cancelTransitionFrame() {
		transitionToken += 1;

		if (transitionFrameId === null) return;

		window.cancelAnimationFrame(transitionFrameId);
		transitionFrameId = null;
	}

	/** Reads the current layout viewport dimensions without forcing synchronous document reflow. */
	function readViewportSize(): BordaOverlaySize {
		return {
			width: viewport.width || window.innerWidth,
			height: viewport.height || window.innerHeight
		};
	}

	/** Stops any active spotlight transition without committing new coordinates. */
	function stopTransition() {
		cancelTransitionFrame();
		isTransitioning = false;
	}

	/** Resolves the overlay SVG element when its inline size must be collapsed for re-measurement. */
	function getCollapsibleOverlay(): SVGSVGElement | null {
		if (!isSizeMeasured) return null;

		return getOverlayElement?.() ?? null;
	}

	/** Commits settled non-transitioning geometry (`fixed` when anchored, `absolute` otherwise). */
	function commitSettledGeometry(options: BordaOverlaySettledGeometryOptions) {
		const {
			element,
			overlayElement,
			spotlight: spotlightStyle,
			isAnchored: isTargetAnchored
		} = options;
		const position: BordaOverlayCssPosition = isTargetAnchored ? 'fixed' : 'absolute';
		const size = measureOverlaySize(isTargetAnchored, overlayElement);

		applyLayout(position, size);

		if (!element) return;

		const rect = element.getBoundingClientRect();
		const measured = measureSpotlightRect(rect, spotlightStyle.padding, isTargetAnchored);

		lastTargetWidth = rect.width;
		lastTargetHeight = rect.height;

		applySpot({ ...measured, r: spotlightStyle.borderRadius });
	}

	/** Clears active transitions and updates backdrop dimensions when no target element is active. */
	function resetOverlay(options: BordaOverlayResetOptions) {
		const { spotlight: spotlightStyle, isAnchored: isTargetAnchored } = options;

		stopTransition();
		commitSettledGeometry({
			element: null,
			overlayElement: null,
			spotlight: spotlightStyle,
			isAnchored: isTargetAnchored
		});
	}

	/** Ends the active spotlight transition and hands off to settled coordinates. */
	function finishTransition() {
		stopTransition();
		commitSettledGeometry({
			element: prevElement,
			overlayElement: null,
			spotlight: lastSpotlightStyle,
			isAnchored: isPrevAnchored
		});
	}

	/** Reports whether switching to `element` should play a smooth spotlight transition. */
	function isTargetAnimatable(element: HTMLElement | null): element is HTMLElement {
		if (!isInitialized || !isAnimated) return false;
		if (!element || !prevElement) return false;

		return element !== prevElement;
	}

	/**
	 * Animates the spotlight in `position: fixed` viewport space toward `element`'s live rect.
	 *
	 * Document-to-document steps interpolate in document space and project into viewport space
	 * (`docSpot - window.scroll`) so concurrent smooth page scrolls cancel out cleanly; steps
	 * involving a viewport-anchored target interpolate directly in clamped viewport coordinates.
	 */
	function startTransition(options: BordaOverlayStartTransitionOptions) {
		const { element, origin: fromViewportSpot, isAnchoredTransition } = options;

		cancelTransitionFrame();

		const activeToken = transitionToken;
		const viewportSize = readViewportSize();
		const transitionOrigin = {
			viewport: fromViewportSpot,
			document: toDocumentSpotlight(fromViewportSpot)
		};

		isTransitioning = true;
		applyLayout('fixed', viewportSize);
		applySpot(fromViewportSpot);

		let startTime: number | null = null;
		let duration = 0;
		let easing: ((progress: number) => number) | null = null;

		function resolveFrameSpot(
			easedProgress: number,
			currentViewport: BordaOverlaySize,
			frameTarget: BordaOverlaySpotlightTarget
		): BordaOverlaySpotlightRect {
			if (isAnchoredTransition) {
				const anchoredOptions = {
					progress: easedProgress,
					origin: fromViewportSpot,
					viewport: currentViewport,
					target: frameTarget
				};

				return interpolateAnchoredSpotlight(anchoredOptions);
			}

			const documentOptions = {
				progress: easedProgress,
				origin: transitionOrigin,
				target: frameTarget
			};

			return interpolateDocumentSpotlight(documentOptions);
		}

		function step(now: number) {
			if (activeToken !== transitionToken) return;

			const backdropElement = getBackdropElement?.() ?? null;

			if (startTime === null) {
				duration = readOverlayTransitionDuration(backdropElement);
				easing = readOverlayTransitionEasing(backdropElement);

				if (duration <= 0) {
					finishTransition();
					return;
				}

				startTime = now - Math.min(OVERLAY_INITIAL_FRAME_MS, duration);
			}

			const progress = Math.max(0, Math.min((now - startTime) / duration, 1));

			if (progress >= 1) {
				transitionFrameId = null;
				finishTransition();
				return;
			}

			const easedProgress = easing ? easing(progress) : progress;
			const currentViewport = readViewportSize();
			const rect = element.getBoundingClientRect();
			const frameTarget: BordaOverlaySpotlightTarget = {
				rect: rect,
				padding: lastSpotlightStyle.padding,
				borderRadius: lastSpotlightStyle.borderRadius
			};

			lastTargetWidth = rect.width;
			lastTargetHeight = rect.height;

			applyLayout('fixed', currentViewport);

			const nextSpot = resolveFrameSpot(easedProgress, currentViewport, frameTarget);

			applySpot(nextSpot);
			backdropElement?.setAttribute(
				'd',
				buildBackdropPath(currentViewport.width, currentViewport.height, nextSpot)
			);

			transitionFrameId = window.requestAnimationFrame(step);
		}

		/**
		 * Defers the initial rAF registration past post-DOM `$effect` hooks so auto-scroll
		 * registers its rAF callback first and updates `window.scroll` before spotlight projection.
		 */
		queueMicrotask(() => {
			if (activeToken !== transitionToken) return;

			transitionFrameId = window.requestAnimationFrame(step);
		});
	}

	/** Synchronizes overlay state on target, anchoring, padding, or border-radius updates. */
	function syncTarget(options: BordaOverlaySyncTargetOptions) {
		const { element, isAnchored: isTargetAnchored, spotlight: spotlightStyle } = options;

		lastSpotlightStyle = spotlightStyle;

		if (!element) {
			resetOverlay({
				spotlight: spotlightStyle,
				isAnchored: isTargetAnchored
			});
			return;
		}

		if (isTargetAnimatable(element)) {
			startTransition({
				element: element,
				origin: toViewportSpotlight(currentSpot, currentCssPosition),
				isAnchoredTransition: isPrevAnchored || isTargetAnchored
			});
			return;
		}

		if (isInitialized && element !== prevElement) {
			stopTransition();
		}

		if (transitionFrameId !== null) return;

		commitSettledGeometry({
			element: element,
			overlayElement: null,
			spotlight: spotlightStyle,
			isAnchored: isTargetAnchored
		});
	}

	/** Recomputes settled overlay geometry on viewport resize or anchored scroll. */
	function refreshOverlayLayout() {
		if (transitionFrameId !== null) return;

		commitSettledGeometry({
			element: prevElement,
			overlayElement: getCollapsibleOverlay(),
			spotlight: lastSpotlightStyle,
			isAnchored: isPrevAnchored
		});
	}

	/** Re-reads overlay geometry only when the target's rendered dimensions actually change. */
	function handleTargetResize(element: HTMLElement) {
		if (transitionFrameId !== null) return;

		const rect = element.getBoundingClientRect();

		if (rect.width === lastTargetWidth && rect.height === lastTargetHeight) return;

		commitSettledGeometry({
			element: element,
			overlayElement: null,
			spotlight: lastSpotlightStyle,
			isAnchored: isPrevAnchored
		});
	}

	$effect.pre(() => {
		const spotlightStyle: BordaOverlaySpotlightStyle = {
			padding: padding,
			borderRadius: borderRadius
		};

		syncTarget({
			element: target,
			isAnchored: isAnchored,
			spotlight: spotlightStyle
		});

		isInitialized = true;
		prevElement = target;
		isPrevAnchored = isAnchored;
	});

	$effect(() => {
		const element = target;

		if (!element) return;

		const observer = new ResizeObserver(() => handleTargetResize(element));

		observer.observe(element);

		return () => observer.disconnect();
	});

	$effect(() => {
		/**
		 * Always recompute on viewport resize. Only viewport-anchored targets also
		 * recompute on scroll; settled document-flow targets stay glued via CSS.
		 */
		void viewport.width;
		void viewport.height;

		if (isAnchored) {
			void scroll.x;
			void scroll.y;
		}

		if (!isViewportInitialized) {
			isViewportInitialized = true;
			return;
		}

		refreshOverlayLayout();
	});

	$effect(() => {
		return cancelTransitionFrame;
	});

	return {
		get backdropPath() {
			return backdropPath;
		},
		get cssPosition() {
			return cssPosition;
		},
		get isTransitioning() {
			return isTransitioning;
		},
		get width() {
			return docW;
		},
		get height() {
			return docH;
		},
		finishTransition
	};
}
