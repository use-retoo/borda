import type { BordaTooltipCssPosition, UseTooltipGlideReturns } from '../../types';

export interface TooltipGlideHarnessOptions {
	isEnabled?: boolean;
	cssPosition?: BordaTooltipCssPosition;
}

export interface TooltipGlideHarness {
	glide: UseTooltipGlideReturns;
	setEnabled: (value: boolean) => Promise<void>;
	setCssPosition: (value: BordaTooltipCssPosition) => Promise<void>;
	cleanup: () => void;
}
