import type { BordaTooltipRect } from '../../types';

/**
 * Shifts completely off-screen targets into a centered virtual viewport rect for
 * flip/shift evaluation (e.g. before smooth scroll brings an incoming step into view),
 * returning the vertical offset to restore on the resolved top coordinate.
 */
export function normalizeTargetViewportRect(
	rect: BordaTooltipRect,
	viewportHeight: number
): { rect: BordaTooltipRect; offsetY: number } {
	const isOffscreenVertically = rect.bottom <= 0 || rect.top >= viewportHeight;

	if (!isOffscreenVertically || viewportHeight <= 0) {
		return { rect, offsetY: 0 };
	}

	const virtualTop = rect.height >= viewportHeight ? 0 : (viewportHeight - rect.height) / 2;
	const offsetY = rect.top - virtualTop;

	return {
		rect: {
			...rect,
			top: virtualTop,
			bottom: virtualTop + rect.height
		},
		offsetY
	};
}
