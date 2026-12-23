import { describe, expect, it } from 'vitest';

import { AnimationEffect } from '@/shared/enums';

import { isTooltipEffectAnimated } from '../index';

describe('isTooltipEffectAnimated', () => {
	describe('basic functionality', () => {
		it('should return true for non-none effects with positive duration', () => {
			expect(isTooltipEffectAnimated(AnimationEffect.FADE, 200)).toBe(true);
		});

		it('should return false when effect is none or duration is zero', () => {
			expect(isTooltipEffectAnimated(AnimationEffect.NONE, 200)).toBe(false);
			expect(isTooltipEffectAnimated(AnimationEffect.FADE, 0)).toBe(false);
		});
	});
});
