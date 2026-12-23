import { clampViewportSpot, interpolateSpotlight, measureSpotlightRect } from '../';

import type { BordaOverlaySpotlightRect } from '../../types';
import type { BordaInterpolateAnchoredSpotlightOptions } from '../../types/internal';

/** Interpolates a transition frame in clamped viewport coordinates for `fixed`/`sticky` steps. */
export function interpolateAnchoredSpotlight(
	options: BordaInterpolateAnchoredSpotlightOptions
): BordaOverlaySpotlightRect {
	const { progress, origin, viewport, target } = options;
	const liveViewportSpot: BordaOverlaySpotlightRect = {
		...measureSpotlightRect(target.rect, target.padding, true),
		r: target.borderRadius
	};
	const clampedTarget = clampViewportSpot(liveViewportSpot, viewport.width, viewport.height);

	return interpolateSpotlight(origin, clampedTarget, progress);
}
