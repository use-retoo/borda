// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';

import { DEFAULT_OVERLAY_TRANSITION_DURATION } from '../../../constants';
import { readOverlayTransitionDuration } from '../index';

describe('readOverlayTransitionDuration', () => {
	describe('basic functionality', () => {
		it('should prefer the CSS custom property over computed transitionDuration', () => {
			const element = document.createElement('div');

			element.style.setProperty('--rb-tour-overlay-transition-duration', '500ms');
			element.style.transitionDuration = '0.2s';

			expect(readOverlayTransitionDuration(element)).toBe(500);
		});

		it('should fall back to computed transitionDuration when custom property is unset', () => {
			const element = document.createElement('div');

			element.style.transitionDuration = '0.4s, 0.1s';

			expect(readOverlayTransitionDuration(element)).toBe(400);
		});
	});

	describe('case handling', () => {
		it('should respect explicit 0ms on the CSS custom property', () => {
			const element = document.createElement('div');

			element.style.setProperty('--rb-tour-overlay-transition-duration', '0ms');

			expect(readOverlayTransitionDuration(element)).toBe(0);
		});

		it('should fall back to the default duration when element is null or styles are unset', () => {
			const element = document.createElement('div');

			expect(readOverlayTransitionDuration(null)).toBe(DEFAULT_OVERLAY_TRANSITION_DURATION);
			expect(readOverlayTransitionDuration(element)).toBe(DEFAULT_OVERLAY_TRANSITION_DURATION);
		});
	});
});
