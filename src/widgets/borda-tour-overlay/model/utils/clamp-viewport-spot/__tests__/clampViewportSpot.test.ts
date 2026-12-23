import { describe, expect, it } from 'vitest';

import { clampViewportSpot } from '../index';

describe('clampViewportSpot', () => {
	describe('basic functionality', () => {
		it('should keep in-bounds spotlight rects intact', () => {
			const inBounds = { x: 100, y: 200, w: 80, h: 40, r: 8 };

			expect(clampViewportSpot(inBounds, 1024, 768)).toEqual(inBounds);
		});

		it('should clamp off-screen coordinates to viewport boundaries', () => {
			const farBelow = { x: -300, y: 2500, w: 80, h: 40, r: 8 };

			expect(clampViewportSpot(farBelow, 1024, 768)).toEqual({
				x: -80,
				y: 768,
				w: 80,
				h: 40,
				r: 8
			});
		});
	});
});
