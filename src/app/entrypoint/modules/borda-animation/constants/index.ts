import { AnimationEffect } from '@/shared/enums';

import { BordaScrollAppearance, BordaTooltipTransition } from '../enums';

import type { BordaOverlayAnimation, BordaTooltipAnimation } from '../types';

export const DEFAULT_TOOLTIP_ANIMATION: BordaTooltipAnimation = {
	enter: AnimationEffect.FADE,
	exit: AnimationEffect.FADE,
	enterDuration: 220,
	exitDuration: 130,
	easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
	appearance: BordaScrollAppearance.AFTER_SCROLL,
	transition: BordaTooltipTransition.FADE
};

export const DEFAULT_OVERLAY_ANIMATION: BordaOverlayAnimation = {
	transitionDuration: 400,
	easing: 'cubic-bezier(0.45, 0, 0.55, 1)'
};
