// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';

import { measureOverlaySize } from '../index';

describe('measureOverlaySize', () => {
	describe('basic functionality', () => {
		it('should return viewport dimensions when anchored', () => {
			Object.defineProperty(document.documentElement, 'clientWidth', {
				value: 1024,
				configurable: true
			});
			Object.defineProperty(document.documentElement, 'clientHeight', {
				value: 768,
				configurable: true
			});

			expect(measureOverlaySize(true, null)).toEqual({ width: 1024, height: 768 });
		});

		it('should collapse and restore overlay inline dimensions while measuring document size', () => {
			const overlay = document.createElement('div');

			overlay.style.width = '1200px';
			overlay.style.height = '900px';

			const size = measureOverlaySize(false, overlay);

			expect(size.width).toBeGreaterThan(0);
			expect(size.height).toBeGreaterThan(0);
			expect(overlay.style.width).toBe('1200px');
			expect(overlay.style.height).toBe('900px');
		});
	});

	describe('case handling', () => {
		it('should measure document size cleanly when overlayElement is null', () => {
			const size = measureOverlaySize(false, null);

			expect(size.width).toBeGreaterThan(0);
			expect(size.height).toBeGreaterThan(0);
		});
	});
});
