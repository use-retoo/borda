// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';

import { BordaElement } from '../../ui';
import { defineBordaElement, getBordaElement } from '../defineBordaElement';

describe('defineBordaElement', () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	describe('basic functionality', () => {
		it('should register the custom element when not yet defined', () => {
			const define = vi.fn();
			const get = vi.fn(() => undefined);

			vi.stubGlobal('customElements', { get, define });

			defineBordaElement();

			expect(get).toHaveBeenCalledWith(BordaElement.tagName);
			expect(define).toHaveBeenCalledWith(BordaElement.tagName, BordaElement);
		});

		it('should return registered constructor from getBordaElement', () => {
			const get = vi.fn(() => BordaElement);

			vi.stubGlobal('customElements', { get, define: vi.fn() });

			expect(getBordaElement()).toBe(BordaElement);
		});
	});

	describe('case handling', () => {
		it('should skip registration when the custom element is already defined', () => {
			const define = vi.fn();
			const get = vi.fn(() => BordaElement);

			vi.stubGlobal('customElements', { get, define });

			defineBordaElement();

			expect(define).not.toHaveBeenCalled();
		});
	});

	describe('edge cases', () => {
		it('should be a safe no-op when customElements is unavailable', () => {
			vi.stubGlobal('customElements', undefined);

			expect(getBordaElement()).toBeUndefined();
			expect(() => defineBordaElement()).not.toThrow();
		});
	});
});
