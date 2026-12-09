import { GLIDE_SETTLE_FRAMES } from '../constants';

import type { UseTooltipGlideProps, UseTooltipGlideReturns } from '../types';

/**
 * Controls when the tooltip's CSS glide transition class is active.
 *
 * Waits for layout to commit after mount (and again whenever `cssPosition` flips
 * between `absolute` and `fixed`), so the initial placement and coordinate-space
 * switches snap immediately instead of flying across the viewport.
 *
 * @param props - Reactive getters for whether glide is requested and the current CSS position.
 * @returns Reactive `isActive` flag driving the glide transition modifier class.
 */
export default function useTooltipGlide({
	getIsEnabled,
	getCssPosition
}: UseTooltipGlideProps): UseTooltipGlideReturns {
	let isSettled = $state(false);

	let frameId: number | null = null;

	const isEnabled = $derived(getIsEnabled());

	/** Cancels any pending rAF scheduled to re-enable glide transitions. */
	function cancel() {
		if (frameId === null) return;

		cancelAnimationFrame(frameId);
		frameId = null;
	}

	/** Waits `remaining` animation frames so the browser commits layout before enabling glide. */
	function requestFrame(remaining: number) {
		frameId = requestAnimationFrame(() => {
			if (remaining > 1) {
				requestFrame(remaining - 1);
				return;
			}

			frameId = null;
			isSettled = true;
		});
	}

	/** Suppresses glide immediately and re-enables it once the next paint settles. */
	function schedule() {
		cancel();

		isSettled = false;

		requestFrame(GLIDE_SETTLE_FRAMES);
	}

	$effect(() => {
		/** Track coordinate-space switches (`absolute ↔ fixed`) so they snap instead of gliding. */
		void getCssPosition();

		if (!isEnabled) {
			cancel();

			isSettled = false;

			return;
		}

		schedule();

		return cancel;
	});

	return {
		get isActive() {
			return isEnabled && isSettled;
		}
	};
}
