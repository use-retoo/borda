// @vitest-environment jsdom
import { afterEach, describe, it, expect } from 'vitest';

import { runAnimator } from './useAnimator.harness.svelte.js';

const CLASS_NAMES = {
	hidden: 'hidden',
	in: 'in',
	out: 'out'
};

const cleanups: Array<() => void> = [];

afterEach(() => {
	while (cleanups.length > 0) {
		cleanups.pop()?.();
	}
});

function createAnimator({
	isHidden = false,
	isAnimated = false,
	isEnterAnimated,
	isExitAnimated,
	classNames = CLASS_NAMES
}: {
	isHidden?: boolean;
	isAnimated?: boolean;
	isEnterAnimated?: boolean;
	isExitAnimated?: boolean;
	classNames?: Partial<typeof CLASS_NAMES>;
} = {}) {
	const harness = runAnimator({
		isHidden,
		isAnimated,
		isEnterAnimated,
		isExitAnimated,
		classNames
	});

	cleanups.push(harness.cleanup);

	return harness.animator;
}

describe('useAnimator', () => {
	describe('basic functionality', () => {
		it('should return isHidden as boolean', () => {
			const animator = createAnimator();

			expect(typeof animator.isHidden).toBe('boolean');
		});

		it('should return hasShownAnimation as boolean', () => {
			const animator = createAnimator();

			expect(typeof animator.hasShownAnimation).toBe('boolean');
		});

		it('should return hasHiddenAnimation as boolean', () => {
			const animator = createAnimator();

			expect(typeof animator.hasHiddenAnimation).toBe('boolean');
		});

		it('should return classes as array', () => {
			const animator = createAnimator();

			expect(Array.isArray(animator.classes)).toBe(true);
		});

		it('should reflect isHidden as false when not hidden', () => {
			const animator = createAnimator({ isHidden: false });

			expect(animator.isHidden).toBe(false);
		});

		it('should reflect isHidden as true when hidden', () => {
			const animator = createAnimator({ isHidden: true });

			expect(animator.isHidden).toBe(true);
		});
	});

	describe('case handling', () => {
		it('should apply hidden class when hidden and not animated', () => {
			const animator = createAnimator({ isHidden: true, isAnimated: false });

			expect(animator.classes).toContain(CLASS_NAMES.hidden);
		});

		it('should not apply hidden class when not hidden', () => {
			const animator = createAnimator({ isHidden: false });

			expect(animator.classes).not.toContain(CLASS_NAMES.hidden);
		});

		it('should not set hasShownAnimation when hidden even with animated', () => {
			const animator = createAnimator({ isHidden: true, isAnimated: true });

			expect(animator.hasShownAnimation).toBe(false);
		});

		it('should not set hasHiddenAnimation without prior visibility', () => {
			const animator = createAnimator({ isHidden: true, isAnimated: true });

			expect(animator.hasHiddenAnimation).toBe(false);
		});

		it('should not apply out class without prior visibility', () => {
			const animator = createAnimator({ isHidden: true, isAnimated: true });

			expect(animator.classes).not.toContain(CLASS_NAMES.out);
		});

		it('should not apply in class when hidden', () => {
			const animator = createAnimator({ isHidden: true, isAnimated: true });

			expect(animator.classes).not.toContain(CLASS_NAMES.in);
		});

		it('should play enter animation when transitioning from hidden to visible', () => {
			const { animator, setHidden, cleanup } = runAnimator({
				isHidden: true,
				isAnimated: true,
				classNames: CLASS_NAMES
			});

			setHidden(false);

			expect(animator.hasShownAnimation).toBe(true);
			expect(animator.classes).toContain(CLASS_NAMES.in);

			cleanup();
		});

		it('should suppress enter animation when getIsEnterAnimated returns false', () => {
			const { animator, setHidden, cleanup } = runAnimator({
				isHidden: true,
				isAnimated: true,
				isEnterAnimated: false,
				classNames: CLASS_NAMES
			});

			setHidden(false);

			expect(animator.hasShownAnimation).toBe(false);
			expect(animator.classes).not.toContain(CLASS_NAMES.in);

			cleanup();
		});

		it('should play exit animation when transitioning from visible to hidden', () => {
			const { animator, setHidden, cleanup } = runAnimator({
				isHidden: false,
				isAnimated: true,
				classNames: CLASS_NAMES
			});

			setHidden(true);

			expect(animator.hasHiddenAnimation).toBe(true);
			expect(animator.classes).toContain(CLASS_NAMES.out);
			expect(animator.classes).not.toContain(CLASS_NAMES.hidden);

			cleanup();
		});

		it('should apply hidden class immediately when getIsExitAnimated returns false', () => {
			const { animator, setHidden, cleanup } = runAnimator({
				isHidden: false,
				isAnimated: true,
				isExitAnimated: false,
				classNames: CLASS_NAMES
			});

			setHidden(true);

			expect(animator.hasHiddenAnimation).toBe(false);
			expect(animator.classes).toContain(CLASS_NAMES.hidden);
			expect(animator.classes).not.toContain(CLASS_NAMES.out);

			cleanup();
		});
	});

	describe('edge cases', () => {
		it('should handle empty classNames without throwing', () => {
			expect(() => {
				createAnimator({
					isHidden: true,
					isAnimated: false,
					classNames: {}
				});
			}).not.toThrow();
		});

		it('should return classes with no applied entries when nothing is active', () => {
			const animator = createAnimator({ isHidden: false, isAnimated: false });

			expect(
				Array.isArray(animator.classes) &&
					animator.classes.every((entry) => {
						return !entry;
					})
			).toBe(true);
		});
	});

	describe('consistency', () => {
		it('should not have hasShownAnimation when isAnimated is false', () => {
			const animator = createAnimator({ isHidden: false, isAnimated: false });

			expect(animator.hasShownAnimation).toBe(false);
		});

		it('should not have hasHiddenAnimation when isAnimated is false', () => {
			const animator = createAnimator({ isHidden: true, isAnimated: false });

			expect(animator.hasHiddenAnimation).toBe(false);
		});

		it('should create independent instances', () => {
			const animatorA = createAnimator({ isHidden: true });
			const animatorB = createAnimator({ isHidden: false });

			expect(animatorA.isHidden).toBe(true);
			expect(animatorB.isHidden).toBe(false);
		});
	});
});
