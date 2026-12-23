import { flushSync, tick } from 'svelte';
import { vi } from 'vitest';

import { ComponentPlacement, ComponentShape, ComponentSize } from '@/shared/enums';
import type { BordaTourTooltipRef } from '@/widgets/borda-tour-tooltip';

import {
	DEFAULT_OVERLAY_ANIMATION,
	DEFAULT_TOOLTIP_ANIMATION
} from '../../../modules/borda-animation/constants';
import useBordaTransition from '../useBordaTransition.svelte.js';

import type { BordaAnimationApi, BordaControllerApi, BordaScrollApi } from '../../../modules';
import type { BordaConfig, BordaStepConfig } from '../../types';
import type { UseBordaTransitionReturns } from '../../types/transition';

/** Runs `useBordaTransition` inside a manual effect root for isolated reactive unit testing. */
export async function runBordaTransition(
	options: {
		config?: Partial<BordaConfig>;
		controller?: Partial<BordaControllerApi>;
		scroll?: Partial<BordaScrollApi>;
		animation?: {
			isEnabled?: boolean;
			tooltip?: Partial<BordaAnimationApi['tooltip']>;
			overlay?: Partial<BordaAnimationApi['overlay']>;
		};
		tourTooltip?: BordaTourTooltipRef | null;
	} = {}
) {
	const initialStep: BordaStepConfig = {
		target: '#step-1',
		title: 'Step 1',
		description: 'First step',
		placement: ComponentPlacement.BOTTOM_START
	};

	const scrollTo = vi.fn(options.scroll?.scrollTo ?? (() => Promise.resolve()));

	let config = $state<BordaConfig>({
		steps: [initialStep],
		size: ComponentSize.MD,
		shape: ComponentShape.CIRCLE,
		visibility: { isAnimated: true, isHidden: false },
		...options.config
	});

	let controller = $state<BordaControllerApi>({
		isActivated: true,
		currentStep: 1,
		currentStepIndex: 0,
		totalSteps: 2,
		hasNextStep: true,
		hasPrevStep: false,
		step: initialStep,
		currentTarget: document.createElement('div'),
		next: vi.fn(),
		prev: vi.fn(),
		finish: vi.fn(),
		changeStep: vi.fn(),
		isMovePrevented: false,
		preventMove: vi.fn(),
		continue: vi.fn(),
		clearMovePrevented: vi.fn(),
		...options.controller
	});

	const scroll: BordaScrollApi = {
		isScrolling: options.scroll?.isScrolling ?? false,
		isLocked: options.scroll?.isLocked ?? false,
		scrollTo
	};

	const animation: BordaAnimationApi = {
		isEnabled: options.animation?.isEnabled ?? true,
		tooltip: {
			...DEFAULT_TOOLTIP_ANIMATION,
			...options.animation?.tooltip
		},
		overlay: {
			...DEFAULT_OVERLAY_ANIMATION,
			transitionDuration: 0,
			...options.animation?.overlay
		}
	};

	const state: { transition: UseBordaTransitionReturns | null } = { transition: null };

	/** Flushes synchronous effects plus the `tick()` and `scrollTo()` microtasks in `revealStep`. */
	async function flushTransition() {
		flushSync();
		await tick();
		await tick();
		await tick();
	}

	async function setStep(
		currentStep: number,
		target: HTMLElement | null,
		step: BordaStepConfig = {
			target: `#step-${currentStep}`,
			title: `Step ${currentStep}`,
			description: `Step ${currentStep} description`,
			placement: ComponentPlacement.BOTTOM_START
		}
	) {
		controller = {
			...controller,
			currentStep,
			currentStepIndex: currentStep - 1,
			currentTarget: target,
			step
		};
		await flushTransition();
	}

	async function setVisibilityHidden(value: boolean) {
		config = {
			...config,
			visibility: {
				...config.visibility,
				isHidden: value
			}
		};
		await flushTransition();
	}

	async function setConfig(patch: Partial<BordaConfig>) {
		config = {
			...config,
			...patch
		};
		await flushTransition();
	}

	const cleanup = $effect.root(() => {
		state.transition = useBordaTransition({
			getConfig: () => config,
			getController: () => controller,
			getScroll: () => scroll,
			getAnimation: () => animation,
			getTourTooltip: () => options.tourTooltip ?? null
		});
	});

	await flushTransition();

	if (!state.transition) {
		throw new Error('useBordaTransition failed to initialize');
	}

	return {
		transition: state.transition,
		scrollTo,
		setStep,
		setVisibilityHidden,
		setConfig,
		cleanup
	};
}
