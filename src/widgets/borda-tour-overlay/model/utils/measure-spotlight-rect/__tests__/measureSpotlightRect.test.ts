// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';

import { measureSpotlightRect } from '../index';

afterEach(() => {
	vi.restoreAllMocks();
});

describe('measureSpotlightRect', () => {
	describe('basic functionality', () => {
		it('should include window scroll offsets when not anchored', () => {
			vi.spyOn(window, 'scrollX', 'get').mockReturnValue(50);
			vi.spyOn(window, 'scrollY', 'get').mockReturnValue(200);

			expect(
				measureSpotlightRect({ left: 20, top: 30, width: 100, height: 40 }, 10, false)
			).toEqual({
				x: 60,
				y: 220,
				w: 120,
				h: 60
			});
		});

		it('should omit window scroll offsets when viewport-anchored', () => {
			vi.spyOn(window, 'scrollX', 'get').mockReturnValue(50);
			vi.spyOn(window, 'scrollY', 'get').mockReturnValue(200);

			expect(measureSpotlightRect({ left: 20, top: 30, width: 100, height: 40 }, 10, true)).toEqual(
				{
					x: 10,
					y: 20,
					w: 120,
					h: 60
				}
			);
		});
	});
});
