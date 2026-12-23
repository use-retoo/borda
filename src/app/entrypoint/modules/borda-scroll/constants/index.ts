import { BordaScrollEasingName } from '@/shared/lib/scroll-easing';

import type { BordaScrollConfig } from '../types';

/** Nominal frame duration (ms) used to seed the first scroll rAF so motion starts immediately. */
export const SCROLL_INITIAL_FRAME_MS = 16;

export const DEFAULT_SCROLL_CONFIG: BordaScrollConfig = {
	block: 'center',
	inline: 'nearest',
	duration: 400,
	easing: BordaScrollEasingName.EASE_IN_OUT,
	offset: {
		x: 0,
		y: 0
	},
	isLocked: false
};
