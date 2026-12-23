import { ComponentPlacement } from '@/shared/enums';

import { BordaTooltipArrowSide } from '../enums';
import { normalizeTargetViewportRect, resolveArrowSide } from '../utils';

import type {
	BordaTooltipOverflow,
	BordaTooltipPlacementFit,
	BordaTooltipPosition,
	BordaTooltipRect,
	BordaTooltipSize,
	BordaTooltipViewportBounds,
	BordaTourTooltipAutoPlacement,
	UseTooltipLayoutProps,
	UseTooltipLayoutReturns
} from '../types';
import type {
	BordaTooltipClampAxisOptions,
	BordaTooltipClampStickyOptions,
	BordaTooltipComputePositionOptions,
	BordaTooltipPlacementSearchOptions,
	BordaTooltipShiftAxisOptions,
	BordaTooltipSpacing,
	BordaTooltipViewportCheckOptions
} from '../types/layout';

/**
 * Computes the tooltip's resolved geometry for a single layout pass.
 *
 * Pure pipeline behind `useTooltipPosition`, modelled on Floating UI's
 * `detectOverflow → flip → shift`: picks the first fallback placement that
 * fits the viewport (else the least-overflowing one), then always shifts the
 * result back into view while keeping it attached to the target — and never
 * letting it overlap the target — and derives the arrow offset.
 *
 * @param props - Snapshot of the elements, placement, spatial params, auto-flip config, and viewport size.
 * @returns The resolved position, the placement actually used, and the arrow offset.
 */
export default function useTooltipLayout({
	target,
	tooltip,
	placement,
	offset,
	margin,
	padding,
	autoPlacement,
	arrow,
	arrowSide,
	viewport
}: UseTooltipLayoutProps): UseTooltipLayoutReturns {
	/**
	 * Builds the default fallback chain for `autoPlacement: true`.
	 *
	 * Mirrors Floating UI's `flip` with alignment handling plus cross-axis
	 * fallback: the mirrored side first, then centered variants (preferred
	 * since they read as the most neutral/balanced placement), then the
	 * opposite-alignment sides, and finally the perpendicular sides
	 * (`middle-*`). The chain is exhaustive so a fitting placement is found
	 * before the tooltip falls back to overflow-shifting on top of the
	 * target. `middle-center` is never used as a fallback since it would
	 * cover the target.
	 */
	function buildDefaultFallback(requestedPlacement: ComponentPlacement): ComponentPlacement[] {
		switch (requestedPlacement) {
			case ComponentPlacement.TOP_START:
				return [
					ComponentPlacement.BOTTOM_START,
					ComponentPlacement.TOP_CENTER,
					ComponentPlacement.BOTTOM_CENTER,
					ComponentPlacement.TOP_END,
					ComponentPlacement.BOTTOM_END,
					ComponentPlacement.MIDDLE_END,
					ComponentPlacement.MIDDLE_START
				];
			case ComponentPlacement.TOP_CENTER:
				return [
					ComponentPlacement.BOTTOM_CENTER,
					ComponentPlacement.TOP_START,
					ComponentPlacement.BOTTOM_START,
					ComponentPlacement.TOP_END,
					ComponentPlacement.BOTTOM_END,
					ComponentPlacement.MIDDLE_END,
					ComponentPlacement.MIDDLE_START
				];
			case ComponentPlacement.TOP_END:
				return [
					ComponentPlacement.BOTTOM_END,
					ComponentPlacement.TOP_CENTER,
					ComponentPlacement.BOTTOM_CENTER,
					ComponentPlacement.TOP_START,
					ComponentPlacement.BOTTOM_START,
					ComponentPlacement.MIDDLE_START,
					ComponentPlacement.MIDDLE_END
				];
			case ComponentPlacement.BOTTOM_START:
				return [
					ComponentPlacement.TOP_START,
					ComponentPlacement.BOTTOM_CENTER,
					ComponentPlacement.TOP_CENTER,
					ComponentPlacement.BOTTOM_END,
					ComponentPlacement.TOP_END,
					ComponentPlacement.MIDDLE_END,
					ComponentPlacement.MIDDLE_START
				];
			case ComponentPlacement.BOTTOM_CENTER:
				return [
					ComponentPlacement.TOP_CENTER,
					ComponentPlacement.BOTTOM_START,
					ComponentPlacement.TOP_START,
					ComponentPlacement.BOTTOM_END,
					ComponentPlacement.TOP_END,
					ComponentPlacement.MIDDLE_END,
					ComponentPlacement.MIDDLE_START
				];
			case ComponentPlacement.BOTTOM_END:
				return [
					ComponentPlacement.TOP_END,
					ComponentPlacement.BOTTOM_CENTER,
					ComponentPlacement.TOP_CENTER,
					ComponentPlacement.BOTTOM_START,
					ComponentPlacement.TOP_START,
					ComponentPlacement.MIDDLE_START,
					ComponentPlacement.MIDDLE_END
				];
			case ComponentPlacement.MIDDLE_START:
				return [
					ComponentPlacement.MIDDLE_END,
					ComponentPlacement.BOTTOM_CENTER,
					ComponentPlacement.TOP_CENTER,
					ComponentPlacement.BOTTOM_START,
					ComponentPlacement.TOP_START,
					ComponentPlacement.BOTTOM_END,
					ComponentPlacement.TOP_END
				];
			case ComponentPlacement.MIDDLE_END:
				return [
					ComponentPlacement.MIDDLE_START,
					ComponentPlacement.BOTTOM_CENTER,
					ComponentPlacement.TOP_CENTER,
					ComponentPlacement.BOTTOM_END,
					ComponentPlacement.TOP_END,
					ComponentPlacement.BOTTOM_START,
					ComponentPlacement.TOP_START
				];
			default:
				return [];
		}
	}

	/** Resolves the `autoPlacement` prop value into a concrete fallback chain. */
	function resolveFallbackChain(
		autoPlacementValue: BordaTourTooltipAutoPlacement | boolean,
		requestedPlacement: ComponentPlacement
	): ComponentPlacement[] {
		switch (autoPlacementValue) {
			case false:
				return [];
			case true:
				return buildDefaultFallback(requestedPlacement);
			default:
				return autoPlacementValue.fallback;
		}
	}

	/** Builds a viewport-relative rect for the target element. */
	function buildViewportRect(targetElement: HTMLElement): BordaTooltipRect {
		const rect = targetElement.getBoundingClientRect();

		return {
			top: rect.top,
			right: rect.right,
			bottom: rect.bottom,
			left: rect.left,
			width: rect.width,
			height: rect.height
		};
	}

	/** Expands a rect outward by `rectPadding` on every side. */
	function expandRect(rect: BordaTooltipRect, rectPadding: number): BordaTooltipRect {
		return {
			top: rect.top - rectPadding,
			right: rect.right + rectPadding,
			bottom: rect.bottom + rectPadding,
			left: rect.left - rectPadding,
			width: rect.width + rectPadding * 2,
			height: rect.height + rectPadding * 2
		};
	}

	/** Reads the tooltip's rendered pixel size from the DOM. */
	function getTooltipSize(tooltipElement: HTMLElement): BordaTooltipSize {
		return { width: tooltipElement.offsetWidth, height: tooltipElement.offsetHeight };
	}

	/** Computes the unconstrained top/left for a single candidate placement. */
	function computePosition(options: BordaTooltipComputePositionOptions): BordaTooltipPosition {
		const { anchor, tooltipSize: size, placement: candidatePlacement, offset: gap } = options;

		switch (candidatePlacement) {
			case ComponentPlacement.TOP_START:
				return {
					top: anchor.top - size.height - gap,
					left: anchor.left
				};
			case ComponentPlacement.TOP_CENTER:
				return {
					top: anchor.top - size.height - gap,
					left: anchor.left + (anchor.width - size.width) / 2
				};
			case ComponentPlacement.TOP_END:
				return {
					top: anchor.top - size.height - gap,
					left: anchor.right - size.width
				};
			case ComponentPlacement.BOTTOM_START:
				return {
					top: anchor.bottom + gap,
					left: anchor.left
				};
			case ComponentPlacement.BOTTOM_CENTER:
				return {
					top: anchor.bottom + gap,
					left: anchor.left + (anchor.width - size.width) / 2
				};
			case ComponentPlacement.BOTTOM_END:
				return {
					top: anchor.bottom + gap,
					left: anchor.right - size.width
				};
			case ComponentPlacement.MIDDLE_START:
				return {
					top: anchor.top + (anchor.height - size.height) / 2,
					left: anchor.left - size.width - gap
				};
			case ComponentPlacement.MIDDLE_END:
				return {
					top: anchor.top + (anchor.height - size.height) / 2,
					left: anchor.right + gap
				};
			case ComponentPlacement.MIDDLE_CENTER:
				return {
					top: anchor.top + (anchor.height - size.height) / 2,
					left: anchor.left + (anchor.width - size.width) / 2
				};
			default:
				return {
					top: anchor.bottom + gap,
					left: anchor.left
				};
		}
	}

	/** Computes the viewport-coordinate min/max bounds leaving `edgePadding` on every side. */
	function getViewportBounds(
		size: BordaTooltipSize,
		viewportSize: BordaTooltipSize,
		edgePadding: number
	): BordaTooltipViewportBounds {
		return {
			minTop: edgePadding,
			maxTop: viewportSize.height - size.height - edgePadding,
			minLeft: edgePadding,
			maxLeft: viewportSize.width - size.width - edgePadding
		};
	}

	/** Measures how far a candidate position overflows the viewport on each side. */
	function detectOverflow(options: BordaTooltipViewportCheckOptions): BordaTooltipOverflow {
		const { position, tooltipSize: size, viewport: viewportSize, edgePadding } = options;
		const bounds = getViewportBounds(size, viewportSize, edgePadding);

		return {
			top: bounds.minTop - position.top,
			bottom: position.top - bounds.maxTop,
			left: bounds.minLeft - position.left,
			right: position.left - bounds.maxLeft
		};
	}

	/** Sums the overflowing sides, ignoring spare gaps on non-overflowing sides. */
	function sumOverflow(overflow: BordaTooltipOverflow): number {
		return (
			Math.max(0, overflow.top) +
			Math.max(0, overflow.right) +
			Math.max(0, overflow.bottom) +
			Math.max(0, overflow.left)
		);
	}

	/** Tests whether a candidate position keeps the tooltip fully inside the viewport. */
	function isFittingInViewport(options: BordaTooltipViewportCheckOptions): boolean {
		const overflow = detectOverflow(options);

		return overflow.top <= 0 && overflow.right <= 0 && overflow.bottom <= 0 && overflow.left <= 0;
	}

	/**
	 * Clamps a single-axis value into the intersection of `sticky` and `viewport` ranges,
	 * falling back to `sticky` when the target itself has scrolled partly off-screen.
	 */
	function clampAxis(options: BordaTooltipClampAxisOptions): number {
		const { value, viewport: viewportRange, sticky } = options;
		const min = Math.max(viewportRange.min, sticky.min);
		const max = Math.min(viewportRange.max, sticky.max);

		if (min <= max) {
			return Math.max(min, Math.min(value, max));
		}

		return Math.max(sticky.min, Math.min(value, sticky.max));
	}

	/**
	 * Shifts a placement-axis coordinate into `viewport` without crossing into the
	 * `(attach.min, attach.max)` zone where the tooltip would overlap the target.
	 */
	function shiftIntoView(options: BordaTooltipShiftAxisOptions): number {
		const { value, preferredSide, viewport: viewportRange, attach } = options;
		const isMinSideFitting = attach.min >= viewportRange.min;
		const isMaxSideFitting = attach.max <= viewportRange.max;

		if (isMinSideFitting && (preferredSide === 'min' || !isMaxSideFitting)) {
			return Math.max(viewportRange.min, Math.min(value, attach.min));
		}

		if (isMaxSideFitting) {
			return Math.min(viewportRange.max, Math.max(value, attach.max));
		}

		/** Neither side leaves room inside the viewport: snap to whichever boundary overflows least. */
		return viewportRange.min - attach.min <= attach.max - viewportRange.max
			? attach.min
			: attach.max;
	}

	/** Shifts a chosen placement fit to stay within the viewport without overlapping the target. */
	function clampStickyToTarget(options: BordaTooltipClampStickyOptions): BordaTooltipPosition {
		const { chosen, anchor, tooltipSize: size, viewport: viewportSize, edgePadding } = options;
		const { position, placement: chosenPlacement } = chosen;
		const minOverlap = 1;

		const isAlignmentVertical =
			chosenPlacement === ComponentPlacement.MIDDLE_START ||
			chosenPlacement === ComponentPlacement.MIDDLE_END ||
			chosenPlacement === ComponentPlacement.MIDDLE_CENTER;

		const bounds = getViewportBounds(size, viewportSize, edgePadding);
		const verticalViewport = { min: bounds.minTop, max: bounds.maxTop };
		const horizontalViewport = { min: bounds.minLeft, max: bounds.maxLeft };

		if (isAlignmentVertical) {
			const preferredSide = chosenPlacement === ComponentPlacement.MIDDLE_START ? 'min' : 'max';
			const topOptions: BordaTooltipClampAxisOptions = {
				value: position.top,
				viewport: verticalViewport,
				sticky: {
					min: anchor.top - size.height + minOverlap,
					max: anchor.bottom - minOverlap
				}
			};
			const leftOptions: BordaTooltipShiftAxisOptions = {
				value: position.left,
				preferredSide: preferredSide,
				viewport: horizontalViewport,
				attach: {
					min: anchor.left - size.width - offset,
					max: anchor.right + offset
				}
			};

			return {
				top: clampAxis(topOptions),
				left: shiftIntoView(leftOptions)
			};
		}

		const isTopSide =
			chosenPlacement === ComponentPlacement.TOP_START ||
			chosenPlacement === ComponentPlacement.TOP_CENTER ||
			chosenPlacement === ComponentPlacement.TOP_END;

		const preferredSide = isTopSide ? 'min' : 'max';
		const topOptions: BordaTooltipShiftAxisOptions = {
			value: position.top,
			preferredSide: preferredSide,
			viewport: verticalViewport,
			attach: {
				min: anchor.top - size.height - offset,
				max: anchor.bottom + offset
			}
		};
		const leftOptions: BordaTooltipClampAxisOptions = {
			value: position.left,
			viewport: horizontalViewport,
			sticky: {
				min: anchor.left - size.width + minOverlap,
				max: anchor.right - minOverlap
			}
		};

		return {
			top: shiftIntoView(topOptions),
			left: clampAxis(leftOptions)
		};
	}

	/** Walks `candidates` in order and returns the first placement that fits the viewport. */
	function findFittingPlacement(
		options: BordaTooltipPlacementSearchOptions
	): BordaTooltipPlacementFit | null {
		const { candidates, anchor, tooltipSize: size, viewport: viewportSize, spacing } = options;

		for (const candidate of candidates) {
			const position = computePosition({
				anchor: anchor,
				tooltipSize: size,
				placement: candidate,
				offset: spacing.offset
			});

			const isFitting = isFittingInViewport({
				position: position,
				tooltipSize: size,
				viewport: viewportSize,
				edgePadding: spacing.edgePadding
			});

			if (isFitting) {
				return { placement: candidate, position: position };
			}
		}

		return null;
	}

	/** Picks the candidate placement with the smallest total viewport overflow. */
	function findBestPlacement(
		options: BordaTooltipPlacementSearchOptions
	): BordaTooltipPlacementFit {
		const { candidates, anchor, tooltipSize: size, viewport: viewportSize, spacing } = options;

		const initialPlacement = candidates[0];
		const initialPosition = computePosition({
			anchor: anchor,
			tooltipSize: size,
			placement: initialPlacement,
			offset: spacing.offset
		});

		let best: BordaTooltipPlacementFit = {
			placement: initialPlacement,
			position: initialPosition
		};

		const initialOverflowOptions: BordaTooltipViewportCheckOptions = {
			position: initialPosition,
			tooltipSize: size,
			viewport: viewportSize,
			edgePadding: spacing.edgePadding
		};

		let bestOverflow = sumOverflow(detectOverflow(initialOverflowOptions));

		for (let i = 1; i < candidates.length; i += 1) {
			const candidate = candidates[i];
			const position = computePosition({
				anchor: anchor,
				tooltipSize: size,
				placement: candidate,
				offset: spacing.offset
			});
			const overflowOptions: BordaTooltipViewportCheckOptions = {
				position: position,
				tooltipSize: size,
				viewport: viewportSize,
				edgePadding: spacing.edgePadding
			};
			const overflow = sumOverflow(detectOverflow(overflowOptions));

			if (overflow < bestOverflow) {
				bestOverflow = overflow;
				best = { placement: candidate, position: position };
			}
		}

		return best;
	}

	/**
	 * Resolves the effective arrow side, preferring a pinned `arrowSide`, then
	 * `arrow.placement`, and falling back to the post-flip `chosenPlacement`.
	 */
	function resolveEffectiveArrowSide(
		chosenPlacement: ComponentPlacement
	): BordaTooltipArrowSide | null {
		if (arrowSide !== undefined) return arrowSide;
		if (arrow === false) return null;

		return resolveArrowSide(arrow ? arrow.placement : chosenPlacement);
	}

	/** Computes where the arrow should be anchored along the tooltip edge to point at target center. */
	function computeArrowOffset(
		targetRect: BordaTooltipRect,
		position: BordaTooltipPosition,
		side: BordaTooltipArrowSide | null
	): number {
		if (side === null) return 0;

		if (side === BordaTooltipArrowSide.TOP || side === BordaTooltipArrowSide.BOTTOM) {
			return targetRect.left + targetRect.width / 2 - position.left;
		}

		return targetRect.top + targetRect.height / 2 - position.top;
	}

	const edgePadding = offset + margin;

	const candidates = [placement, ...resolveFallbackChain(autoPlacement, placement)];

	const targetRect = buildViewportRect(target);

	const normalizedTarget = normalizeTargetViewportRect(targetRect, viewport.height);

	const anchor = expandRect(normalizedTarget.rect, padding);

	const tooltipSize = getTooltipSize(tooltip);

	const spacing: BordaTooltipSpacing = { offset, edgePadding };

	const placementSearch: BordaTooltipPlacementSearchOptions = {
		candidates,
		anchor,
		tooltipSize,
		viewport,
		spacing
	};

	/** Flip: the first candidate that fits, otherwise the least-overflowing one. */
	const chosen = findFittingPlacement(placementSearch) ?? findBestPlacement(placementSearch);

	/** Shift: always nudge into view while staying attached to the target (no-op when it already fits). */
	const shifted = clampStickyToTarget({
		chosen,
		anchor,
		tooltipSize,
		viewport,
		edgePadding
	});

	const effectiveArrowSide = resolveEffectiveArrowSide(chosen.placement);

	return {
		position: {
			top: shifted.top + normalizedTarget.offsetY,
			left: shifted.left
		},
		placement: chosen.placement,
		arrowOffset: computeArrowOffset(normalizedTarget.rect, shifted, effectiveArrowSide)
	};
}
