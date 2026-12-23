import { AnimationEffect } from '@/shared/enums';

/** Reports whether a tooltip enter or exit effect is animated with a positive duration. */
export function isTooltipEffectAnimated(effect: AnimationEffect, duration: number): boolean {
	if (effect === AnimationEffect.NONE) return false;

	return duration > 0;
}
