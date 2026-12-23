import { describe, expect, it } from 'vitest';

import { useAxisTarget } from '../';

describe('useAxisTarget', () => {
	describe('basic functionality', () => {
		it('should return a resolve function', () => {
			const { resolve } = useAxisTarget();

			expect(typeof resolve).toBe('function');
		});
	});

	describe('start alignment', () => {
		it('should scroll to align element start with viewport start', () => {
			const { resolve } = useAxisTarget();

			const result = resolve({
				alignment: 'start',
				viewport: { scroll: 0, size: 800 },
				element: { start: 200, size: 100 }
			});

			expect(result).toBe(200);
		});

		it('should account for current scroll with start alignment', () => {
			const { resolve } = useAxisTarget();

			const result = resolve({
				alignment: 'start',
				viewport: { scroll: 100, size: 800 },
				element: { start: 200, size: 100 }
			});

			expect(result).toBe(300);
		});
	});

	describe('end alignment', () => {
		it('should scroll to align element end with viewport end', () => {
			const { resolve } = useAxisTarget();

			const result = resolve({
				alignment: 'end',
				viewport: { scroll: 0, size: 800 },
				element: { start: 600, size: 100 }
			});

			expect(result).toBe(-100);
		});
	});

	describe('center alignment', () => {
		it('should scroll to center element in viewport', () => {
			const { resolve } = useAxisTarget();

			const result = resolve({
				alignment: 'center',
				viewport: { scroll: 0, size: 800 },
				element: { start: 700, size: 200 }
			});

			expect(result).toBe(400);
		});

		it('should return current scroll when element is already centered', () => {
			const { resolve } = useAxisTarget();

			const result = resolve({
				alignment: 'center',
				viewport: { scroll: 0, size: 800 },
				element: { start: 300, size: 200 }
			});

			expect(result).toBe(0);
		});
	});

	describe('nearest alignment', () => {
		it('should return current scroll when element is fully visible', () => {
			const { resolve } = useAxisTarget();

			const result = resolve({
				alignment: 'nearest',
				viewport: { scroll: 0, size: 800 },
				element: { start: 100, size: 200 }
			});

			expect(result).toBe(0);
		});

		it('should scroll to show element when it is before viewport', () => {
			const { resolve } = useAxisTarget();

			const result = resolve({
				alignment: 'nearest',
				viewport: { scroll: 200, size: 800 },
				element: { start: -50, size: 100 }
			});

			expect(result).toBe(150);
		});

		it('should scroll to show element when it is after viewport', () => {
			const { resolve } = useAxisTarget();

			const result = resolve({
				alignment: 'nearest',
				viewport: { scroll: 0, size: 800 },
				element: { start: 750, size: 100 }
			});

			expect(result).toBe(50);
		});
	});

	describe('consistency', () => {
		it('should create independent instances', () => {
			const a = useAxisTarget();
			const b = useAxisTarget();

			const options = {
				alignment: 'start' as const,
				viewport: { scroll: 0, size: 800 },
				element: { start: 200, size: 100 }
			};

			expect(a.resolve(options)).toBe(b.resolve(options));
		});
	});
});
