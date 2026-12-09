import type { UseAnimatorProps, UseAnimatorReturns } from '../../types';

export interface AnimatorHarnessOptions {
	isHidden?: boolean;
	isAnimated?: boolean;
	isEnterAnimated?: boolean;
	isExitAnimated?: boolean;
	classNames: UseAnimatorProps['classNames'];
}

export interface AnimatorHarness {
	animator: UseAnimatorReturns;
	setHidden: (value: boolean) => void;
	cleanup: () => void;
}
