// @vitest-environment jsdom
import { afterEach, describe, it, expect, vi } from 'vitest';

import { resolveIsAnimationEnabled } from '../index';

/** Stubs `window.matchMedia` to report the given reduced-motion preference. */
function mockReducedMotion(matches: boolean) {
	Object.defineProperty(window, 'matchMedia', {
		configurable: true,
		writable: true,
		value: vi.fn().mockReturnValue({ matches })
	});
}

afterEach(() => {
	vi.restoreAllMocks();
	Reflect.deleteProperty(window, 'matchMedia');
});

describe('resolveIsAnimationEnabled', () => {
	describe('basic functionality', () => {
		it('should return true when animation config is undefined', () => {
			expect(resolveIsAnimationEnabled(undefined)).toBe(true);
		});

		it('should return true when animation config is an empty object', () => {
			expect(resolveIsAnimationEnabled({})).toBe(true);
		});

		it('should return true when isEnabled is true', () => {
			expect(resolveIsAnimationEnabled({ isEnabled: true })).toBe(true);
		});
	});

	describe('case handling', () => {
		it('should return false when animation is false', () => {
			expect(resolveIsAnimationEnabled(false)).toBe(false);
		});

		it('should return false when isEnabled is false', () => {
			expect(resolveIsAnimationEnabled({ isEnabled: false })).toBe(false);
		});

		it('should return false when prefers-reduced-motion is active', () => {
			mockReducedMotion(true);

			expect(resolveIsAnimationEnabled({ isEnabled: true })).toBe(false);
		});
	});
});
