import { flushSync } from 'svelte';

import useAnimator from '../useAnimator.svelte.js';

import type { UseAnimatorReturns } from '../../types';
import type { AnimatorHarness, AnimatorHarnessOptions } from './useAnimator.types.js';

/** Runs `useAnimator` inside a manual effect root, mirroring how it runs inside a mounted component. */
export function runAnimator(options: AnimatorHarnessOptions): AnimatorHarness {
	const { isEnterAnimated, isExitAnimated, classNames } = options;

	let isHidden = $state(options.isHidden ?? false);

	const isAnimated = options.isAnimated ?? false;

	const state: { animator: UseAnimatorReturns | null } = { animator: null };

	function setHidden(value: boolean) {
		isHidden = value;
		flushSync();
	}

	const cleanup = $effect.root(() => {
		state.animator = useAnimator({
			getIsAnimated: () => isAnimated,
			getIsEnterAnimated: isEnterAnimated !== undefined ? () => isEnterAnimated : undefined,
			getIsExitAnimated: isExitAnimated !== undefined ? () => isExitAnimated : undefined,
			getIsHidden: () => isHidden,
			classNames: classNames
		});
	});

	flushSync();

	if (!state.animator) {
		throw new Error('useAnimator failed to initialize');
	}

	return {
		animator: state.animator,
		setHidden,
		cleanup
	};
}
