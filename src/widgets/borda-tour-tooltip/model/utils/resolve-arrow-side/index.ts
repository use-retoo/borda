import { ComponentPlacement } from '@/shared/enums';

import { BordaTooltipArrowSide } from '../../enums';

/**
 * Maps a placement to the tooltip edge that hosts the arrow.
 *
 * The arrow always points from the tooltip toward the target, so the side
 * is the opposite of the placement main axis: `bottom-*` placements put
 * the tooltip below the target, so the arrow sits on the `top` edge.
 *
 * @param placement - The (effective) tooltip placement.
 * @returns The tooltip edge that hosts the arrow, or `null` for placements
 *   without a meaningful arrow side (e.g. `middle-center`).
 */
export function resolveArrowSide(placement: ComponentPlacement): BordaTooltipArrowSide | null {
	switch (placement) {
		case ComponentPlacement.BOTTOM_START:
		case ComponentPlacement.BOTTOM_CENTER:
		case ComponentPlacement.BOTTOM_END:
			return BordaTooltipArrowSide.TOP;

		case ComponentPlacement.TOP_START:
		case ComponentPlacement.TOP_CENTER:
		case ComponentPlacement.TOP_END:
			return BordaTooltipArrowSide.BOTTOM;

		case ComponentPlacement.MIDDLE_END:
			return BordaTooltipArrowSide.LEFT;

		case ComponentPlacement.MIDDLE_START:
			return BordaTooltipArrowSide.RIGHT;

		default:
			return null;
	}
}
