import { describe, expect, it } from 'vitest';

import { ComponentPlacement } from '@/shared/enums';

import { BordaTooltipArrowSide } from '../../../enums';
import { resolveArrowSide } from '../index';

describe('resolveArrowSide', () => {
	describe('basic functionality', () => {
		it('should map bottom placements to the top arrow side', () => {
			expect(resolveArrowSide(ComponentPlacement.BOTTOM_START)).toBe(BordaTooltipArrowSide.TOP);
			expect(resolveArrowSide(ComponentPlacement.BOTTOM_CENTER)).toBe(BordaTooltipArrowSide.TOP);
			expect(resolveArrowSide(ComponentPlacement.BOTTOM_END)).toBe(BordaTooltipArrowSide.TOP);
		});

		it('should map top placements to the bottom arrow side', () => {
			expect(resolveArrowSide(ComponentPlacement.TOP_START)).toBe(BordaTooltipArrowSide.BOTTOM);
			expect(resolveArrowSide(ComponentPlacement.TOP_CENTER)).toBe(BordaTooltipArrowSide.BOTTOM);
			expect(resolveArrowSide(ComponentPlacement.TOP_END)).toBe(BordaTooltipArrowSide.BOTTOM);
		});

		it('should map horizontal middle placements to the opposite horizontal arrow side', () => {
			expect(resolveArrowSide(ComponentPlacement.MIDDLE_END)).toBe(BordaTooltipArrowSide.LEFT);
			expect(resolveArrowSide(ComponentPlacement.MIDDLE_START)).toBe(BordaTooltipArrowSide.RIGHT);
		});
	});

	describe('edge cases', () => {
		it('should return null for middle-center placement', () => {
			expect(resolveArrowSide(ComponentPlacement.MIDDLE_CENTER)).toBeNull();
		});
	});
});
