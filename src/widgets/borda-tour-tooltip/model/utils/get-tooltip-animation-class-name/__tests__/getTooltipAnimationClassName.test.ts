import { describe, expect, it } from 'vitest';

import { AnimationEffect } from '@/shared/enums';

import { getTooltipAnimationClassName } from '../index';

describe('getTooltipAnimationClassName', () => {
	describe('basic functionality', () => {
		it('should format modifier classes for runnable animation effects', () => {
			expect(getTooltipAnimationClassName(AnimationEffect.SCALE)).toBe(
				'rb-tour-tooltip--anim-scale'
			);
			expect(getTooltipAnimationClassName(AnimationEffect.SLIDE)).toBe(
				'rb-tour-tooltip--anim-slide'
			);
		});

		it('should return null when effect is none', () => {
			expect(getTooltipAnimationClassName(AnimationEffect.NONE)).toBeNull();
		});
	});
});
