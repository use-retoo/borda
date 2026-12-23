// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';

import { interpolateDocumentSpotlight } from '../index';

afterEach(() => {
	vi.restoreAllMocks();
});

describe('interpolateDocumentSpotlight', () => {
	describe('basic functionality', () => {
		it('should interpolate in document space and project into viewport coordinates', () => {
			vi.spyOn(window, 'scrollX', 'get').mockReturnValue(0);
			vi.spyOn(window, 'scrollY', 'get').mockReturnValue(400);

			const originSpot = { x: 100, y: 200, w: 100, h: 40, r: 8 };

			const spot = interpolateDocumentSpotlight({
				progress: 0.5,
				origin: {
					viewport: originSpot,
					document: originSpot
				},
				target: {
					rect: { left: 100, top: 600, width: 100, height: 40 },
					padding: 0,
					borderRadius: 8
				}
			});

			expect(spot).toEqual({
				x: 100,
				y: 200,
				w: 100,
				h: 40,
				r: 8
			});
		});
	});

	describe('edge cases', () => {
		it('should bound projected viewport coordinates monotonically between origin and live target', () => {
			vi.spyOn(window, 'scrollX', 'get').mockReturnValue(0);
			vi.spyOn(window, 'scrollY', 'get').mockReturnValue(600);

			const originSpot = { x: 100, y: 300, w: 100, h: 40, r: 8 };

			const spot = interpolateDocumentSpotlight({
				progress: 0.1,
				origin: {
					viewport: originSpot,
					document: originSpot
				},
				target: {
					rect: { left: 100, top: 600, width: 100, height: 40 },
					padding: 0,
					borderRadius: 8
				}
			});

			expect(spot.y).toBeGreaterThanOrEqual(300);
			expect(spot.y).toBeLessThanOrEqual(600);
		});
	});
});
