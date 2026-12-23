import type { BordaOverlaySpotlightRect } from '../../types';

/** Computes the spotlight cutout coordinates in viewport (`isAnchored`) or document space. */
export function measureSpotlightRect(
	rect: Pick<DOMRectReadOnly, 'left' | 'top' | 'width' | 'height'>,
	padding: number,
	isAnchored: boolean
): Omit<BordaOverlaySpotlightRect, 'r'> {
	const offsetX = isAnchored ? 0 : window.scrollX;
	const offsetY = isAnchored ? 0 : window.scrollY;

	return {
		x: rect.left + offsetX - padding,
		y: rect.top + offsetY - padding,
		w: rect.width + padding * 2,
		h: rect.height + padding * 2
	};
}
