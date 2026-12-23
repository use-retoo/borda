// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';

import { readOverlayTransitionEasing } from '../index';

describe('readOverlayTransitionEasing', () => {
	describe('basic functionality', () => {
		it('should read --rb-tour-overlay-transition-easing when set on the element', () => {
			const element = document.createElement('div');

			element.style.setProperty('--rb-tour-overlay-transition-easing', 'linear');

			const easing = readOverlayTransitionEasing(element);

			expect(easing(0.4)).toBe(0.4);
		});

		it('should fall back to computed transitionTimingFunction when custom property is unset', () => {
			const element = document.createElement('div');

			element.style.transitionTimingFunction = 'linear, ease';

			const easing = readOverlayTransitionEasing(element);

			expect(easing(0.3)).toBe(0.3);
		});
	});

	describe('case handling', () => {
		it('should fall back to default ease-in-out curve when element is null', () => {
			const easing = readOverlayTransitionEasing(null);

			expect(easing(0)).toBe(0);
			expect(easing(0.5)).toBeCloseTo(0.5, 2);
			expect(easing(1)).toBe(1);
		});
	});
});
