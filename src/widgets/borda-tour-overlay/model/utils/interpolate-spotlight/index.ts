import type { BordaOverlaySpotlightRect } from '../../types';

/** Linearly interpolates every spotlight geometry field at `progress` (`0..1`). */
export function interpolateSpotlight(
	from: BordaOverlaySpotlightRect,
	to: BordaOverlaySpotlightRect,
	progress: number
): BordaOverlaySpotlightRect {
	return {
		x: from.x + (to.x - from.x) * progress,
		y: from.y + (to.y - from.y) * progress,
		w: from.w + (to.w - from.w) * progress,
		h: from.h + (to.h - from.h) * progress,
		r: from.r + (to.r - from.r) * progress
	};
}
