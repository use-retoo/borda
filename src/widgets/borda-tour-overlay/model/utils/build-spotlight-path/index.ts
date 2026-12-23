import type { BordaOverlaySpotlightRect } from '../../types';

/** Builds a rounded-rectangle SVG subpath for the spotlight cutout. */
export function buildSpotlightPath({ x, y, w, h, r }: BordaOverlaySpotlightRect): string {
	const cr = Math.min(Math.max(0, r), w / 2, h / 2);

	if (cr <= 0) {
		return `M ${x} ${y} H ${x + w} V ${y + h} H ${x} Z`;
	}

	return [
		`M ${x + cr} ${y}`,
		`H ${x + w - cr}`,
		`A ${cr} ${cr} 0 0 1 ${x + w} ${y + cr}`,
		`V ${y + h - cr}`,
		`A ${cr} ${cr} 0 0 1 ${x + w - cr} ${y + h}`,
		`H ${x + cr}`,
		`A ${cr} ${cr} 0 0 1 ${x} ${y + h - cr}`,
		`V ${y + cr}`,
		`A ${cr} ${cr} 0 0 1 ${x + cr} ${y}`,
		`Z`
	].join(' ');
}
