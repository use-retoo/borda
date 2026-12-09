// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';

import { DEFAULT_OVERLAY_TRANSITION_DURATION } from '../../constants';
import {
	buildBackdropPath,
	buildSpotlightPath,
	parseCssDuration,
	readOverlayTransitionDuration
} from '../index';

afterEach(() => {
	vi.restoreAllMocks();
});

describe('overlay utils', () => {
	describe('buildSpotlightPath', () => {
		it('should build a rounded-rectangle subpath', () => {
			const path = buildSpotlightPath({ x: 10, y: 20, w: 100, h: 50, r: 8 });

			expect(path).toContain('M 18 20');
			expect(path).toContain('A 8 8 0 0 1');
			expect(path.endsWith('Z')).toBe(true);
		});

		it('should clamp radius to half of the shortest side', () => {
			const path = buildSpotlightPath({ x: 0, y: 0, w: 20, h: 10, r: 30 });

			expect(path).toContain('A 5 5 0 0 1');
		});
	});

	describe('buildBackdropPath', () => {
		it('should build only the outer rect when spotlight is null', () => {
			expect(buildBackdropPath(800, 600, null)).toBe('M 0 0 H 800 V 600 H 0 Z');
		});

		it('should append the spotlight subpath when spotlight is provided', () => {
			const spotlight = { x: 10, y: 20, w: 100, h: 50, r: 8 };

			expect(buildBackdropPath(800, 600, spotlight)).toBe(
				`M 0 0 H 800 V 600 H 0 Z ${buildSpotlightPath(spotlight)}`
			);
		});
	});

	describe('parseCssDuration', () => {
		it('should parse millisecond values', () => {
			expect(parseCssDuration('350ms')).toBe(350);
			expect(parseCssDuration('0ms')).toBe(0);
		});

		it('should convert second values to milliseconds', () => {
			expect(parseCssDuration('0.35s')).toBe(350);
			expect(parseCssDuration('1.5s')).toBe(1500);
		});

		it('should return null for empty or non-numeric strings', () => {
			expect(parseCssDuration('')).toBeNull();
			expect(parseCssDuration('auto')).toBeNull();
		});
	});

	describe('readOverlayTransitionDuration', () => {
		it('should fall back to the default duration when element is null', () => {
			expect(readOverlayTransitionDuration(null)).toBe(DEFAULT_OVERLAY_TRANSITION_DURATION);
		});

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

		it('should respect explicit 0ms on the CSS custom property', () => {
			const element = document.createElement('div');

			element.style.setProperty('--rb-tour-overlay-transition-duration', '0ms');

			expect(readOverlayTransitionDuration(element)).toBe(0);
		});

		it('should fall back to the default duration when neither style is set', () => {
			const element = document.createElement('div');

			expect(readOverlayTransitionDuration(element)).toBe(DEFAULT_OVERLAY_TRANSITION_DURATION);
		});
	});
});
