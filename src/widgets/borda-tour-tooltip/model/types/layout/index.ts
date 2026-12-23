import type { ComponentPlacement } from '@/shared/enums';

import type {
	BordaTooltipPlacementFit,
	BordaTooltipPosition,
	BordaTooltipRect,
	BordaTooltipSize
} from '../index';

/** Closed `[min, max]` numeric interval on a single coordinate axis. */
export interface BordaTooltipAxisRange {
	min: number;
	max: number;
}

/** Main-axis offset and viewport edge padding pair used during placement search. */
export interface BordaTooltipSpacing {
	offset: number;
	edgePadding: number;
}

/** Options for computing an unconstrained tooltip position for one placement. */
export interface BordaTooltipComputePositionOptions {
	anchor: BordaTooltipRect;
	tooltipSize: BordaTooltipSize;
	placement: ComponentPlacement;
	offset: number;
}

/** Options for evaluating viewport bounds and overflow of a candidate tooltip position. */
export interface BordaTooltipViewportCheckOptions {
	position: BordaTooltipPosition;
	tooltipSize: BordaTooltipSize;
	viewport: BordaTooltipSize;
	edgePadding: number;
}

/** Options for clamping an alignment-axis coordinate within sticky and viewport ranges. */
export interface BordaTooltipClampAxisOptions {
	value: number;
	viewport: BordaTooltipAxisRange;
	sticky: BordaTooltipAxisRange;
}

/** Options for shifting a placement-axis coordinate into view without overlapping the target. */
export interface BordaTooltipShiftAxisOptions {
	value: number;
	preferredSide: 'min' | 'max';
	viewport: BordaTooltipAxisRange;
	attach: BordaTooltipAxisRange;
}

/** Options for shifting a chosen placement fit into the viewport while staying attached. */
export interface BordaTooltipClampStickyOptions {
	chosen: BordaTooltipPlacementFit;
	anchor: BordaTooltipRect;
	tooltipSize: BordaTooltipSize;
	viewport: BordaTooltipSize;
	edgePadding: number;
}

/** Options for scoring and selecting the best fitting placement across a candidate chain. */
export interface BordaTooltipPlacementSearchOptions {
	candidates: ComponentPlacement[];
	anchor: BordaTooltipRect;
	tooltipSize: BordaTooltipSize;
	viewport: BordaTooltipSize;
	spacing: BordaTooltipSpacing;
}
