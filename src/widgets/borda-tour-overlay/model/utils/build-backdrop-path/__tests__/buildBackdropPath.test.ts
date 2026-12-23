import { describe, expect, it } from 'vitest';

import { buildSpotlightPath } from '../../build-spotlight-path';
import { buildBackdropPath } from '../index';

describe('buildBackdropPath', () => {
	describe('basic functionality', () => {
		it('should build only the outer rect when spotlight is null', () => {
			expect(buildBackdropPath(800, 600, null)).toBe('M 0 0 H 800 V 600 H 0 Z');
		});

		it('should append the spotlight subpath when spotlight is provided', () => {
			const spotlight = { x: 10, y: 20, w: 100, h: 50, r: 8 };

			expect(buildBackdropPath(800, 600, spotlight)).toBe(
				`M 0 0 H 800 V 600 H 0 Z ${buildSpotlightPath(spotlight)}`
			);
		});
	});
});
