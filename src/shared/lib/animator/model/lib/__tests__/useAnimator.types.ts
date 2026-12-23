import type { UseAnimatorProps, UseAnimatorReturns } from '../../types';

export interface AnimatorHarnessOptions {
	isAnimated?: boolean;
	isEnterAnimated?: boolean;
	isExitAnimated?: boolean;
	isHidden?: boolean;
	classNames: UseAnimatorProps['classNames'];
}

export interface AnimatorHarness {
	animator: UseAnimatorReturns;
	setHidden: (value: boolean) => void;
	cleanup: () => void;
}
