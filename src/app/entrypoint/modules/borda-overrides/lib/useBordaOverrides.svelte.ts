import { OverrideLayer } from '@/shared/enums';
import { deepMerge } from '@/shared/utils';

import { LAYER_ORDER } from '../constants';

import type { BordaConfig, BordaStepConfig, UseBordaConfigReturns } from '../../../model';
import type { UseBordaOverridesReturns } from '../types';

/**
 * Manages runtime config overrides via named layers and a deep-merge strategy.
 *
 * Each layer is identified by name and merged in a fixed order,
 * so higher-priority layers always win.
 *
 * @param config - The reactive config store to overlay overrides on.
 * @returns A reactive `resolved` config and methods to `set`/`resolve` overrides.
 */
export default function useBordaOverrides(config: UseBordaConfigReturns): UseBordaOverridesReturns {
	const layers = $state<Partial<Record<OverrideLayer, () => Partial<BordaConfig>>>>({});

	const resolved = $derived(resolve());

	function set(layer: OverrideLayer, value: (() => Partial<BordaConfig>) | null) {
		if (value === null) {
			delete layers[layer];
		} else {
			layers[layer] = value;
		}
	}

	function resolve(): BordaConfig {
		let result = config.current;

		for (const name of LAYER_ORDER) {
			const fn = layers[name];

			if (fn) {
				result = deepMerge(result, fn() as BordaConfig);
			}
		}

		return result;
	}

	function applyStep(step: BordaStepConfig | null) {
		if (!step) {
			set(OverrideLayer.STEP, null);
			return;
		}

		const {
			tourOverlay,
			tourTooltip,
			tourImage,
			tourButtons,
			tourProgress,
			tourSkip,
			closeButton
		} = step;

		const isStepOverridden = [
			tourOverlay,
			tourTooltip,
			tourImage,
			tourButtons,
			tourProgress,
			tourSkip,
			closeButton
		].some((override) => override !== undefined);

		if (!isStepOverridden) {
			set(OverrideLayer.STEP, null);
			return;
		}

		const stepOverrides = {
			tourOverlay,
			tourTooltip,
			tourImage,
			tourButtons,
			tourProgress,
			tourSkip,
			closeButton
		};

		set(OverrideLayer.STEP, () => stepOverrides);
	}

	return {
		get resolved() {
			return resolved;
		},
		resolve,
		set,
		applyStep
	};
}
