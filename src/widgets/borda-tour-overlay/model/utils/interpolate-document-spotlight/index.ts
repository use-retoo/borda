import { interpolateSpotlight, measureSpotlightRect } from '../';

import type { BordaOverlaySpotlightRect } from '../../types';
import type { BordaInterpolateDocumentSpotlightOptions } from '../../types/internal';

/**
 * Interpolates a transition frame in document space and projects it into viewport
 * coordinates, bounding within `[origin.viewport, liveViewportSpot]` so mismatched
 * scroll/overlay curves can never pull the spotlight backwards.
 */
export function interpolateDocumentSpotlight(
	options: BordaInterpolateDocumentSpotlightOptions
): BordaOverlaySpotlightRect {
	const { progress, origin, target } = options;
	const liveViewportSpot = measureSpotlightRect(target.rect, target.padding, true);
	const liveDocSpot: BordaOverlaySpotlightRect = {
		...measureSpotlightRect(target.rect, target.padding, false),
		r: target.borderRadius
	};
	const interpolatedDoc = interpolateSpotlight(origin.document, liveDocSpot, progress);
	const projectedX = interpolatedDoc.x - window.scrollX;
	const projectedY = interpolatedDoc.y - window.scrollY;
	const minX = Math.min(origin.viewport.x, liveViewportSpot.x);
	const maxX = Math.max(origin.viewport.x, liveViewportSpot.x);
	const minY = Math.min(origin.viewport.y, liveViewportSpot.y);
	const maxY = Math.max(origin.viewport.y, liveViewportSpot.y);

	return {
		...interpolatedDoc,
		x: Math.max(minX, Math.min(projectedX, maxX)),
		y: Math.max(minY, Math.min(projectedY, maxY))
	};
}
