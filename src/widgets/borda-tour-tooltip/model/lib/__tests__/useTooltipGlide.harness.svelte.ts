import { flushSync, tick } from 'svelte';

import useTooltipGlide from '../useTooltipGlide.svelte.js';

import type { BordaTooltipCssPosition, UseTooltipGlideReturns } from '../../types';
import type { TooltipGlideHarness, TooltipGlideHarnessOptions } from './useTooltipGlide.types.js';

/** Runs `useTooltipGlide` inside a manual effect root, mirroring how it runs inside a mounted component. */
export async function runTooltipGlide(
	options: TooltipGlideHarnessOptions = {}
): Promise<TooltipGlideHarness> {
	let isEnabled = $state(options.isEnabled ?? true);

	let cssPosition = $state<BordaTooltipCssPosition>(options.cssPosition ?? 'absolute');

	const state: { glide: UseTooltipGlideReturns | null } = { glide: null };

	async function setEnabled(value: boolean) {
		isEnabled = value;
		flushSync();
		await tick();
	}

	async function setCssPosition(value: BordaTooltipCssPosition) {
		cssPosition = value;
		flushSync();
		await tick();
	}

	const cleanup = $effect.root(() => {
		state.glide = useTooltipGlide({
			getIsEnabled: () => isEnabled,
			getCssPosition: () => cssPosition
		});
	});

	flushSync();

	await tick();

	if (!state.glide) {
		throw new Error('useTooltipGlide failed to initialize');
	}

	return {
		glide: state.glide,
		setEnabled,
		setCssPosition,
		cleanup
	};
}
