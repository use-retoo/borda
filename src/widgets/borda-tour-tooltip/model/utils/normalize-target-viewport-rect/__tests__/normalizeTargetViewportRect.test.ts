import { describe, expect, it } from 'vitest';

import { normalizeTargetViewportRect } from '../index';

describe('normalizeTargetViewportRect', () => {
	describe('basic functionality', () => {
		it('should return on-screen rects unchanged with zero offsetY', () => {
			const onscreen = { left: 100, right: 200, top: 200, bottom: 260, width: 100, height: 60 };

			expect(normalizeTargetViewportRect(onscreen, 800)).toEqual({
				rect: onscreen,
				offsetY: 0
			});
		});

		it('should center off-screen vertical rects and return the restorative offsetY', () => {
			const offscreen = { left: 100, right: 200, top: 1200, bottom: 1260, width: 100, height: 60 };

			expect(normalizeTargetViewportRect(offscreen, 800)).toEqual({
				rect: { ...offscreen, top: 370, bottom: 430 },
				offsetY: 830
			});
		});
	});
});
