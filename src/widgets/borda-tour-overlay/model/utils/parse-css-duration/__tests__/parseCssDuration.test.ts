import { describe, expect, it } from 'vitest';

import { parseCssDuration } from '../index';

describe('parseCssDuration', () => {
	describe('basic functionality', () => {
		it('should parse millisecond values', () => {
			expect(parseCssDuration('350ms')).toBe(350);
			expect(parseCssDuration('0ms')).toBe(0);
		});

		it('should convert second values to milliseconds', () => {
			expect(parseCssDuration('0.35s')).toBe(350);
			expect(parseCssDuration('1.5s')).toBe(1500);
		});
	});

	describe('edge cases', () => {
		it('should return null for empty or non-numeric strings', () => {
			expect(parseCssDuration('')).toBeNull();
			expect(parseCssDuration('auto')).toBeNull();
		});
	});
});
