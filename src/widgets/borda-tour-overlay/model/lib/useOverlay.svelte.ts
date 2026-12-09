import { useScrollPosition } from '@/shared/lib/scroll-position';
import { useViewportSize } from '@/shared/lib/viewport-size';
import { isViewportAnchored } from '@/shared/utils';

import { buildBackdropPath, readOverlayTransitionDuration } from '../utils';

import type { BordaOverlayCssPosition, UseOverlayProps, UseOverlayReturns } from '../types';

/**
 * Computes the overlay backdrop with a spotlight hole cut out over the target.
 *
 * Anchoring mirrors the tooltip:
 *
 * - Document-flow target (the common case): the backdrop spans the whole
 *   document and the spotlight sits at document coordinates, with the SVG
 *   rendered `position: absolute`. It scrolls with the page in sync with the
 *   target — no per-frame recompute, no lag.
 * - Viewport-anchored target (`position: fixed`/`sticky`): the backdrop spans
 *   the viewport and the spotlight sits at viewport coordinates, with the SVG
 *   rendered `position: fixed` and recomputed on scroll to keep tracking the
 *   target.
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

	let cssPosition = $state<BordaOverlayCssPosition>('fixed');

	let isTransitioning = $state(false);

	let hasInitialized = false;

	let prevElement: HTMLElement | null = null;

	let prevAnchored: boolean | null = null;

	let transitionTimer: number | null = null;

	const viewport = useViewportSize();

	const scroll = useScrollPosition();

	const anchored = $derived(isViewportAnchored(getTargetElement()));

	const spotlight = $derived(
		getTargetElement() ? { x: spotX, y: spotY, w: spotW, h: spotH, r: getBorderRadius() } : null
	);

	const backdropPath = $derived(buildBackdropPath(docW, docH, spotlight));

	/**
	 * Backdrop covers the layout viewport when anchored, else the whole scrollable document.
	 *
	 * Uses `clientWidth`/`clientHeight` (excluding scrollbar tracks) and temporarily collapses
	 * the overlay's own inline dimensions while reading `scrollWidth`/`scrollHeight`, so the
	 * SVG never triggers or latches extra horizontal/vertical scrollbars.
	 */
	function readOverlaySize(isAnchored: boolean) {
		const doc = document.documentElement;

		const viewportW = doc.clientWidth || window.innerWidth;
		const viewportH = doc.clientHeight || window.innerHeight;

		if (isAnchored) {
			docW = viewportW;
			docH = viewportH;

			return;
		}

		const overlayEl = getOverlayElement?.() ?? null;

		const prevWidth = overlayEl?.style.width ?? '';
		const prevHeight = overlayEl?.style.height ?? '';

		if (overlayEl) {
			overlayEl.style.width = '0px';
			overlayEl.style.height = '0px';
		}

		docW = Math.max(doc.scrollWidth, viewportW);
		docH = Math.max(doc.scrollHeight, viewportH);

		if (overlayEl) {
			overlayEl.style.width = prevWidth;
			overlayEl.style.height = prevHeight;
		}
	}

	/** Spotlight uses viewport coords when anchored, else document coords. */
	function readSpotRect(isAnchored: boolean) {
		const element = getTargetElement();

		if (!element) return;

		const padding = getPadding();
		const rect = element.getBoundingClientRect();

		const offsetX = isAnchored ? 0 : window.scrollX;
		const offsetY = isAnchored ? 0 : window.scrollY;

		spotX = rect.left + offsetX - padding;
		spotY = rect.top + offsetY - padding;
		spotW = rect.width + padding * 2;
		spotH = rect.height + padding * 2;
	}

	function update() {
		const isAnchored = anchored;

		cssPosition = isAnchored ? 'fixed' : 'absolute';

		readOverlaySize(isAnchored);
		readSpotRect(isAnchored);
	}

	/** Clears any pending fallback timer for the spotlight transition. */
	function clearTransitionTimer() {
		if (transitionTimer === null) return;

		window.clearTimeout(transitionTimer);

		transitionTimer = null;
	}

	/** Ends the active spotlight transition (called from `transitionend` or fallback timer). */
	function finishTransition() {
		clearTransitionTimer();

		isTransitioning = false;
	}

	$effect(() => {
		const element = getTargetElement();

		const isAnchored = anchored;

		const isElementChange = hasInitialized && element !== prevElement;
		/**
		 * Switching between `absolute` (document coords) and `fixed` (viewport coords)
		 * shifts every path coordinate by `window.scrollY`; interpolating `d` across
		 * coordinate spaces would fling the spotlight across the screen.
		 */
		const didAnchoringChange = hasInitialized && prevAnchored !== isAnchored;

		clearTransitionTimer();

		const transitionDuration = readOverlayTransitionDuration(getBackdropElement?.() ?? null);
		const shouldTransition =
			isElementChange && !didAnchoringChange && getIsAnimated() && transitionDuration > 0;

		if (shouldTransition) {
			isTransitioning = true;

			/** Fallback timer for engines (Safari/Firefox) where SVG `transition: d` does not fire `transitionend`. */
			transitionTimer = window.setTimeout(finishTransition, transitionDuration);
		} else {
			isTransitioning = false;
		}

		update();

		hasInitialized = true;
		prevElement = element;
		prevAnchored = isAnchored;

		const observer = element ? new ResizeObserver(update) : null;

		if (element) observer?.observe(element);

		return () => {
			observer?.disconnect();
			clearTransitionTimer();
		};
	});

	$effect(() => {
		/**
		 * Always recompute on viewport resize. Only viewport-anchored targets also
		 * recompute on scroll; document-flow targets stay glued via CSS and would
		 * only jitter if recomputed per scroll frame.
		 */
		void viewport.width;
		void viewport.height;

		if (anchored) {
			void scroll.x;
			void scroll.y;
		}

		update();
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
