import type { BordaOverlayCssPosition, BordaOverlaySpotlightRect } from '../../types';

/** Converts spotlight coordinates from the given overlay CSS positioning mode into viewport space. */
export function toViewportSpotlight(
	spot: BordaOverlaySpotlightRect,
	position: BordaOverlayCssPosition
): BordaOverlaySpotlightRect {
	if (position !== 'absolute') return spot;

	return {
		...spot,
		x: spot.x - window.scrollX,
		y: spot.y - window.scrollY
	};
}
