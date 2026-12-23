import { AnimationEffect } from '@/shared/enums';

/** Resolves the modifier class for a tooltip animation effect, omitting it for `none`. */
export function getTooltipAnimationClassName(effect: AnimationEffect): string | null {
	if (effect === AnimationEffect.NONE) return null;

	return `rb-tour-tooltip--anim-${effect}`;
}
