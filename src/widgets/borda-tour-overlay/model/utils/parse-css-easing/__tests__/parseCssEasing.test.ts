import { describe, expect, it } from 'vitest';

import { createCubicBezierEasing } from '../../create-cubic-bezier-easing';
import { parseCssEasing } from '../index';

describe('parseCssEasing', () => {
	describe('basic functionality', () => {
		it('should resolve CSS keyword and cubic-bezier timing functions', () => {
			const linear = parseCssEasing('linear');
			const easeOut = createCubicBezierEasing(0.22, 0.61, 0.36, 1);
			const parsedBezier = parseCssEasing('cubic-bezier(0.22, 0.61, 0.36, 1)');

			expect(linear?.(0.35)).toBe(0.35);
			expect(parsedBezier?.(0)).toBe(0);
			expect(parsedBezier?.(1)).toBe(1);
			expect(parsedBezier?.(0.25)).toBeCloseTo(easeOut(0.25), 3);
		});

		it('should resolve standard CSS keyword easings', () => {
			expect(parseCssEasing('ease')?.(0.5)).toBeGreaterThan(0.5);
			expect(parseCssEasing('ease-in')?.(0.25)).toBeLessThan(0.25);
			expect(parseCssEasing('ease-out')?.(0.25)).toBeGreaterThan(0.25);
			expect(parseCssEasing('ease-in-out')?.(0.5)).toBeCloseTo(0.5, 2);
		});
	});

	describe('edge cases', () => {
		it('should return null for unsupported or out-of-range easing strings', () => {
			expect(parseCssEasing('')).toBeNull();
			expect(parseCssEasing('steps(4, end)')).toBeNull();
			expect(parseCssEasing('cubic-bezier(1.5, 0, 0.2, 1)')).toBeNull();
		});
	});
});
