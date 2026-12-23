import { describe, expect, it } from 'vitest';

import { buildSpotlightPath } from '../index';

describe('buildSpotlightPath', () => {
	describe('basic functionality', () => {
		it('should build a rounded-rectangle subpath', () => {
			const path = buildSpotlightPath({ x: 10, y: 20, w: 100, h: 50, r: 8 });

			expect(path).toContain('M 18 20');
			expect(path).toContain('A 8 8 0 0 1');
			expect(path.endsWith('Z')).toBe(true);
		});
	});

	describe('edge cases', () => {
		it('should clamp radius to half of the shortest side', () => {
			const path = buildSpotlightPath({ x: 0, y: 0, w: 20, h: 10, r: 30 });

			expect(path).toContain('A 5 5 0 0 1');
		});

		it('should build a sharp rectangle without degenerate arcs when radius is 0', () => {
			const path = buildSpotlightPath({ x: 10, y: 20, w: 100, h: 50, r: 0 });

			expect(path).toBe('M 10 20 H 110 V 70 H 10 Z');
			expect(path).not.toContain('A ');
		});
	});
});
