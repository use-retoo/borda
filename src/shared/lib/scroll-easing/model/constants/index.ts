import { BordaScrollEasingName } from '../enums';

import type { BordaScrollEasingFn } from '../types';

/** Built-in easing function table keyed by {@link BordaScrollEasingName}. */
export const BUILTIN_EASINGS: Record<BordaScrollEasingName, BordaScrollEasingFn> = {
	[BordaScrollEasingName.LINEAR]: (progress) => progress,
	[BordaScrollEasingName.EASE]: (progress) => progress * progress * (3 - 2 * progress),
	[BordaScrollEasingName.EASE_IN]: (progress) => progress * progress,
	[BordaScrollEasingName.EASE_OUT]: (progress) => 1 - (1 - progress) * (1 - progress),
	[BordaScrollEasingName.EASE_IN_OUT]: (progress) =>
		progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2
};

/** CSS timing-function equivalents matching {@link BUILTIN_EASINGS} velocity curves. */
export const SCROLL_CSS_EASINGS: Record<BordaScrollEasingName, string> = {
	[BordaScrollEasingName.LINEAR]: 'linear',
	[BordaScrollEasingName.EASE]: 'cubic-bezier(0.3333, 0, 0.6667, 1)',
	[BordaScrollEasingName.EASE_IN]: 'cubic-bezier(0.3333, 0, 0.6667, 0.3333)',
	[BordaScrollEasingName.EASE_OUT]: 'cubic-bezier(0.3333, 0.6667, 0.6667, 1)',
	[BordaScrollEasingName.EASE_IN_OUT]: 'cubic-bezier(0.45, 0, 0.55, 1)'
};

/** Fallback easing used when an unknown name is provided to {@link useScrollEasing}. */
export const DEFAULT_SCROLL_EASING_NAME = BordaScrollEasingName.EASE_IN_OUT;
