import type { BordaTourTooltipRef } from '@/widgets/borda-tour-tooltip';

import type { BordaAnimationApi, BordaControllerApi, BordaScrollApi } from '../../../modules';
import type { BordaConfig, BordaStepConfig } from '../config';

/** Snapshot of the currently rendered step, target, index, and resolved config. */
export interface BordaDisplayedState {
	step: BordaStepConfig | undefined;
	target: HTMLElement | null;
	currentStep: number;
	config: BordaConfig;
}

/** Reactive getters passed into {@link useBordaTransition}. */
export interface UseBordaTransitionProps {
	getConfig: () => BordaConfig;
	getController: () => BordaControllerApi;
	getScroll: () => BordaScrollApi;
	getAnimation: () => BordaAnimationApi;
	getTourTooltip: () => BordaTourTooltipRef | null;
}

/** Reactive step-transition state returned by {@link useBordaTransition}. */
export interface UseBordaTransitionReturns {
	displayed: BordaDisplayedState;
	isHidden: boolean;
	hasGlide: boolean;
	handleExitComplete: () => void;
}
