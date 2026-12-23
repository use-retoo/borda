import { describe, expect, it } from 'vitest';

import { createCubicBezierEasing } from '../index';

describe('createCubicBezierEasing', () => {
	describe('basic functionality', () => {
		it('should evaluate cubic-bezier curves with faster initial acceleration for ease-out', () => {
			const easeOut = createCubicBezierEasing(0.22, 0.61, 0.36, 1);

			expect(easeOut(0)).toBe(0);
			expect(easeOut(0.25)).toBeGreaterThan(0.25);
			expect(easeOut(1)).toBe(1);
		});

		it('should produce 0.5 at midpoint for symmetric ease-in-out curves', () => {
			const easeInOut = createCubicBezierEasing(0.45, 0, 0.55, 1);

			expect(easeInOut(0.5)).toBeCloseTo(0.5, 3);
		});
	});
});
