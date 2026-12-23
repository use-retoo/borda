// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';

import { interpolateAnchoredSpotlight } from '../index';

describe('interpolateAnchoredSpotlight', () => {
	describe('basic functionality', () => {
		it('should interpolate toward the clamped live viewport spotlight', () => {
			const spot = interpolateAnchoredSpotlight({
				progress: 0.5,
				origin: { x: 100, y: 100, w: 100, h: 40, r: 8 },
				viewport: { width: 1024, height: 768 },
				target: {
					rect: { left: 200, top: 300, width: 100, height: 40 },
					padding: 0,
					borderRadius: 8
				}
			});

			expect(spot).toEqual({
				x: 150,
				y: 200,
				w: 100,
				h: 40,
				r: 8
			});
		});
	});

	describe('edge cases', () => {
		it('should clamp far off-screen target coordinates to viewport height before interpolating', () => {
			const spot = interpolateAnchoredSpotlight({
				progress: 0.5,
				origin: { x: 100, y: 100, w: 100, h: 40, r: 8 },
				viewport: { width: 1024, height: 700 },
				target: {
					rect: { left: 100, top: 2500, width: 100, height: 40 },
					padding: 0,
					borderRadius: 8
				}
			});

			expect(spot.y).toBe(400);
		});
	});
});
