import { createCubicBezierEasing } from '../';
import { CSS_EASING_KEYWORD_BEZIERS, CUBIC_BEZIER_PATTERN } from '../../constants';

/** Parses a CSS timing function (`linear`, `ease*`, `cubic-bezier(...)`) into an easing callback. */
export function parseCssEasing(raw: string): ((progress: number) => number) | null {
	const normalized = raw.trim().toLowerCase();

	if (!normalized) return null;
	if (normalized === 'linear') return (progress) => progress;

	const keywordBezier = CSS_EASING_KEYWORD_BEZIERS[normalized];

	if (keywordBezier) {
		return createCubicBezierEasing(
			keywordBezier[0],
			keywordBezier[1],
			keywordBezier[2],
			keywordBezier[3]
		);
	}

	const match = CUBIC_BEZIER_PATTERN.exec(normalized);

	if (!match) return null;

	const x1 = Number.parseFloat(match[1]);
	const y1 = Number.parseFloat(match[2]);
	const x2 = Number.parseFloat(match[3]);
	const y2 = Number.parseFloat(match[4]);

	if (x1 < 0 || x1 > 1 || x2 < 0 || x2 > 1) return null;

	return createCubicBezierEasing(x1, y1, x2, y2);
}
