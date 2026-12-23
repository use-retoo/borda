import { describe, expect, it } from 'vitest';

import { DEFAULT_SCROLL_EASING_NAME, SCROLL_CSS_EASINGS } from '../../../constants';
import { BordaScrollEasingName } from '../../../enums';
import { resolveScrollCssEasing } from '../index';

describe('resolveScrollCssEasing', () => {
	describe('basic functionality', () => {
		it('should map every built-in scroll easing name to its CSS timing function', () => {
			for (const name of Object.values(BordaScrollEasingName)) {
				expect(resolveScrollCssEasing(name)).toBe(SCROLL_CSS_EASINGS[name]);
			}
		});
	});

	describe('case handling', () => {
		it('should fall back to the default scroll CSS easing when undefined', () => {
			expect(resolveScrollCssEasing(undefined)).toBe(
				SCROLL_CSS_EASINGS[DEFAULT_SCROLL_EASING_NAME]
			);
		});

		it('should return undefined when a custom JavaScript easing callback is passed', () => {
			expect(resolveScrollCssEasing((progress) => progress)).toBeUndefined();
		});
	});
});
