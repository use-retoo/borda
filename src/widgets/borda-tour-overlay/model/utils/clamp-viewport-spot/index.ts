import type { BordaOverlaySpotlightRect } from '../../types';

/**
 * Clamps an off-screen viewport spotlight target to the viewport boundaries
 * during in-flight transitions so long page scrolls glide smoothly across the
 * screen instead of flinging the cutout off-viewport.
 */
export function clampViewportSpot(
	spot: BordaOverlaySpotlightRect,
	viewportWidth: number,
	viewportHeight: number
): BordaOverlaySpotlightRect {
	return {
		...spot,
		x: Math.max(-spot.w, Math.min(spot.x, viewportWidth)),
		y: Math.max(-spot.h, Math.min(spot.y, viewportHeight))
	};
}
