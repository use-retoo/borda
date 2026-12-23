import { resolveScrollCssEasing } from '@/shared/lib/scroll-easing';
import { resolveIsAnimationEnabled } from '@/shared/utils';

import { DEFAULT_OVERLAY_ANIMATION, DEFAULT_TOOLTIP_ANIMATION } from '../constants';

import type { UseBordaConfigReturns } from '../../../model';
import type {
	BordaAnimationConfig,
	BordaOverlayAnimation,
	BordaTooltipAnimation,
	UseBordaAnimationReturns
} from '../types';

/**
 * Centralizes animation timings for the tooltip and overlay.
 *
 * Config is read reactively, so `mergeConfig({ animation: ... })` at runtime
 * is picked up on the next access. Pass `animation: false` to fully disable.
 */
export default function useBordaAnimation(config: UseBordaConfigReturns): UseBordaAnimationReturns {
	const animation = $derived(config.getConfig().animation);

	const scroll = $derived(config.getConfig().scroll);

	const overrides: Partial<BordaAnimationConfig> = $derived(animation ? animation : {});

	const isEnabled = $derived(resolveIsAnimationEnabled(animation));

	const scrollOverlayDefaults = $derived(resolveScrollOverlayDefaults());

	const tooltip: BordaTooltipAnimation = $derived({
		...DEFAULT_TOOLTIP_ANIMATION,
		...(overrides.tooltip ?? {})
	});

	const overlay: BordaOverlayAnimation = $derived({
		...scrollOverlayDefaults,
		...(overrides.overlay ?? {})
	});

	/** Aligns default spotlight duration and easing with active page scroll when not explicitly overridden. */
	function resolveScrollOverlayDefaults(): BordaOverlayAnimation {
		if (!scroll) return DEFAULT_OVERLAY_ANIMATION;

		const scrollDuration = scroll.duration;
		const transitionDuration =
			scrollDuration !== undefined && scrollDuration > 0
				? scrollDuration
				: DEFAULT_OVERLAY_ANIMATION.transitionDuration;
		const easing = resolveScrollCssEasing(scroll.easing) ?? DEFAULT_OVERLAY_ANIMATION.easing;

		return { transitionDuration, easing };
	}

	function apply() {
		if (animation === false) return;

		config.mergeConfig({
			animation: {
				isEnabled: overrides.isEnabled ?? true,
				tooltip,
				overlay
			}
		});
	}

	return {
		apply,
		get api() {
			return {
				get isEnabled() {
					return isEnabled;
				},
				get tooltip() {
					return tooltip;
				},
				get overlay() {
					return overlay;
				}
			};
		}
	};
}
