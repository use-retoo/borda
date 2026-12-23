// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';

import { toDocumentSpotlight } from '../index';

afterEach(() => {
	vi.restoreAllMocks();
});

describe('toDocumentSpotlight', () => {
	describe('basic functionality', () => {
		it('should add window scroll offsets to viewport spotlight coordinates', () => {
			vi.spyOn(window, 'scrollX', 'get').mockReturnValue(40);
			vi.spyOn(window, 'scrollY', 'get').mockReturnValue(300);

			expect(toDocumentSpotlight({ x: 100, y: 200, w: 120, h: 60, r: 8 })).toEqual({
				x: 140,
				y: 500,
				w: 120,
				h: 60,
				r: 8
			});
		});
	});
});
