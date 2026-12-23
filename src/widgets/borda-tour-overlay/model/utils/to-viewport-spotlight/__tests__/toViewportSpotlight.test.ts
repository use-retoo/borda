// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';

import { toViewportSpotlight } from '../index';

afterEach(() => {
	vi.restoreAllMocks();
});

describe('toViewportSpotlight', () => {
	describe('basic functionality', () => {
		it('should subtract window scroll offsets when position is absolute', () => {
			vi.spyOn(window, 'scrollX', 'get').mockReturnValue(40);
			vi.spyOn(window, 'scrollY', 'get').mockReturnValue(300);

			const docSpot = { x: 140, y: 500, w: 120, h: 60, r: 8 };

			expect(toViewportSpotlight(docSpot, 'absolute')).toEqual({
				x: 100,
				y: 200,
				w: 120,
				h: 60,
				r: 8
			});
		});

		it('should return the spotlight unchanged when position is fixed', () => {
			vi.spyOn(window, 'scrollX', 'get').mockReturnValue(40);
			vi.spyOn(window, 'scrollY', 'get').mockReturnValue(300);

			const fixedSpot = { x: 100, y: 200, w: 120, h: 60, r: 8 };

			expect(toViewportSpotlight(fixedSpot, 'fixed')).toEqual(fixedSpot);
		});
	});
});
