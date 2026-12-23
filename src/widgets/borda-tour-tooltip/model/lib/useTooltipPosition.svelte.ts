import { ComponentPlacement } from '@/shared/enums';
import { useScrollPosition } from '@/shared/lib/scroll-position';
import { useViewportSize } from '@/shared/lib/viewport-size';
import { isBrowser, isViewportAnchored, resolvePlacement } from '@/shared/utils';

import useTooltipLayout from './useTooltipLayout';

import type {
	BordaTooltipCssPosition,
	UseTooltipPositionProps,
	UseTooltipPositionReturns
} from '../types';

/**
 * Reactive tooltip positioning hook with auto-flip support.
 *
 * Thin reactive shell over {@link useTooltipLayout}, which resolves a
 * viewport-relative position. How that position is consumed depends on the
 * target's anchoring:
 *
 * - Document-flow target (the common case): the position is converted to
 *   document coordinates and the tooltip is rendered `position: absolute`, so it
 *   scrolls with the page in sync with the target — no per-frame JS, no jitter.
 * - Viewport-anchored target (`position: fixed`/`sticky`): the position is used
 *   verbatim and the tooltip is rendered `position: fixed`, tracking the target
 *   on scroll so it stays glued to a target that itself stays in the viewport.
 *
 * @param props - Reactive getters for target/tooltip elements, placement, spatial params, and auto-flip config.
 * @returns Reactive `top`, `left`, `cssPosition`, `effectivePlacement`, and `arrowOffset` values.
 */
export default function useTooltipPosition({
	getTargetElement,
	getTooltipElement,
	getPlacement,
	getOffset,
	getMargin,
	getPadding,
	getAutoPlacement,
	getArrow,
	getIsHidden
}: UseTooltipPositionProps): UseTooltipPositionReturns {
	let top = $state(0);

	let left = $state(0);

	let cssPosition = $state<BordaTooltipCssPosition>('absolute');

	let effectivePlacement = $state<ComponentPlacement>(ComponentPlacement.BOTTOM_START);

	let arrowOffset = $state(0);

	let lastTooltipWidth = 0;

	let lastTooltipHeight = 0;

	const viewport = useViewportSize();

	const scroll = useScrollPosition();

	const target = $derived(getTargetElement());

	const tooltip = $derived(getTooltipElement());

	const placement = $derived(resolvePlacement(getPlacement()));

	const offset = $derived(getOffset());

	const margin = $derived(getMargin());

	const padding = $derived(getPadding());

	const autoPlacement = $derived(getAutoPlacement());

	const arrow = $derived(getArrow());

	const isAnchored = $derived(isViewportAnchored(target));

	const isHidden = $derived(getIsHidden());

	/**
	 * Resolves the layout and writes the position into state.
	 *
	 * For document-flow targets the viewport-relative result is offset by the
	 * current scroll into document coordinates (read non-reactively — the
	 * document position is scroll-invariant). Viewport-anchored targets use it
	 * verbatim.
	 */
	function recompute(
		targetElement: HTMLElement | null,
		tooltipElement: HTMLElement | null,
		isTargetAnchored: boolean
	) {
		if (!targetElement || !tooltipElement) return;

		lastTooltipWidth = tooltipElement.offsetWidth;
		lastTooltipHeight = tooltipElement.offsetHeight;

		const viewportSize = {
			width: viewport.width,
			height: viewport.height
		};

		const layout = useTooltipLayout({
			target: targetElement,
			tooltip: tooltipElement,
			placement: placement,
			offset: offset,
			margin: margin,
			padding: padding,
			autoPlacement: autoPlacement,
			arrow: arrow,
			viewport: viewportSize
		});

		const scrollX = isTargetAnchored || !isBrowser ? 0 : window.scrollX;
		const scrollY = isTargetAnchored || !isBrowser ? 0 : window.scrollY;

		top = layout.position.top + scrollY;
		left = layout.position.left + scrollX;

		cssPosition = isTargetAnchored ? 'fixed' : 'absolute';

		effectivePlacement = layout.placement;
		arrowOffset = layout.arrowOffset;
	}

	/** Re-runs positioning only when the tooltip's own dimensions actually change. */
	function handleTooltipResize(tooltipElement: HTMLElement) {
		if (
			tooltipElement.offsetWidth === lastTooltipWidth &&
			tooltipElement.offsetHeight === lastTooltipHeight
		) {
			return;
		}

		recompute(target, tooltipElement, isAnchored);
	}

	$effect.pre(() => {
		/**
		 * Runs pre-DOM so `top`, `left`, `effectivePlacement`, and `arrowOffset`
		 * commit in the same patch that removes `--hidden` and starts `--anim-in`,
		 * preventing a 1-frame position jump during enter animations.
		 *
		 * Only viewport-anchored targets additionally track scroll; document-flow
		 * targets stay glued via CSS and never recompute on scroll.
		 */
		void isHidden;

		if (isAnchored) {
			void scroll.x;
			void scroll.y;
		}

		recompute(target, tooltip, isAnchored);
	});

	$effect(() => {
		const tooltipElement = tooltip;

		if (!tooltipElement) return;

		const observer = new ResizeObserver(() => handleTooltipResize(tooltipElement));

		observer.observe(tooltipElement);

		return () => observer.disconnect();
	});

	return {
		get top() {
			return top;
		},
		get left() {
			return left;
		},
		get cssPosition() {
			return cssPosition;
		},
		get effectivePlacement() {
			return effectivePlacement;
		},
		get arrowOffset() {
			return arrowOffset;
		}
	};
}
