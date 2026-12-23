import { DEFAULT_SCROLL_EASING_NAME, SCROLL_CSS_EASINGS } from '../../constants';

import type { BordaScrollEasing } from '../../types';

/**
 * Resolves a scroll easing identifier to its matching CSS timing-function string.
 *
 * Returns `undefined` when a custom JavaScript easing callback is supplied so
 * CSS consumers fall back to their stylesheet easing variable.
 */
export function resolveScrollCssEasing(easing?: BordaScrollEasing): string | undefined {
	if (typeof easing === 'function') return undefined;
	if (easing) return SCROLL_CSS_EASINGS[easing];

	return SCROLL_CSS_EASINGS[DEFAULT_SCROLL_EASING_NAME];
}
