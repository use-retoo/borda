import { describe, expect, it } from 'vitest';

import { interpolateSpotlight } from '../index';

describe('interpolateSpotlight', () => {
	describe('basic functionality', () => {
		it('should linearly interpolate position, dimensions, and corner radius', () => {
			const from = { x: 0, y: 100, w: 200, h: 80, r: 16 };
			const to = { x: 100, y: 300, w: 100, h: 40, r: 0 };

			expect(interpolateSpotlight(from, to, 0.5)).toEqual({
				x: 50,
				y: 200,
				w: 150,
				h: 60,
				r: 8
			});
		});
	});

	describe('edge cases', () => {
		it('should return exact endpoints at progress 0 and 1', () => {
			const from = { x: 10, y: 20, w: 80, h: 40, r: 6 };
			const to = { x: 90, y: 120, w: 160, h: 80, r: 12 };

			expect(interpolateSpotlight(from, to, 0)).toEqual(from);
			expect(interpolateSpotlight(from, to, 1)).toEqual(to);
		});
	});
});
