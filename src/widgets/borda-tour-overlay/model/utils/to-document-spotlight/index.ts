import type { BordaOverlaySpotlightRect } from '../../types';

/** Converts viewport-space spotlight coordinates into document coordinates. */
export function toDocumentSpotlight(
	viewportSpot: BordaOverlaySpotlightRect
): BordaOverlaySpotlightRect {
	return {
		...viewportSpot,
		x: viewportSpot.x + window.scrollX,
		y: viewportSpot.y + window.scrollY
	};
}
