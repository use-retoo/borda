import { buildSpotlightPath } from '../';

import type { BordaOverlaySpotlightRect } from '../../types';

/** Builds the full backdrop SVG path, optionally cutting out a spotlight rect. */
export function buildBackdropPath(
	width: number,
	height: number,
	spotlight: BordaOverlaySpotlightRect | null
): string {
	const outer = `M 0 0 H ${width} V ${height} H 0 Z`;

	if (!spotlight) return outer;

	return `${outer} ${buildSpotlightPath(spotlight)}`;
}
