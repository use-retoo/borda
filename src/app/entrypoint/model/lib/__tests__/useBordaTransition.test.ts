// @vitest-environment jsdom
import { flushSync, tick } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { AnimationEffect, ComponentSize } from '@/shared/enums';

import { BordaScrollAppearance, BordaTooltipTransition } from '../../../modules';
import { INITIAL_REVEAL_SETTLE_FRAMES, TOOLTIP_EXIT_FALLBACK_PADDING } from '../../constants';

import { runBordaTransition } from './useBordaTransition.harness.svelte.js';

/** Stubs `requestAnimationFrame` / `cancelAnimationFrame` with a manual frame queue. */
function mockAnimationFrames() {
	const frames = new Map<number, FrameRequestCallback>();

	let nextId = 1;

	vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
		const id = nextId++;

		frames.set(id, cb);

		return id;
	});

	const cancelSpy = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation((id) => {
		frames.delete(id);
	});

	/** Runs all animation frame callbacks queued for the next paint frame and flushes reactivity. */
	async function stepFrame(time = 16) {
		if (frames.size === 0) return;

		const batch = [...frames.values()];

		frames.clear();

		for (const cb of batch) {
			cb(time);
		}

		await tick();
		await tick();
		flushSync();
	}

	return { frames, cancelSpy, stepFrame };
}

afterEach(() => {
	vi.useRealTimers();
	vi.restoreAllMocks();
});

describe('useBordaTransition', () => {
	describe('basic functionality', () => {
		it('should keep isHidden true on initial mount until scroll and settle frames finish', async () => {
			const { stepFrame } = mockAnimationFrames();

			const { transition, cleanup } = await runBordaTransition();

			expect(transition.isHidden).toBe(true);

			for (let frame = 0; frame < INITIAL_REVEAL_SETTLE_FRAMES - 1; frame += 1) {
				await stepFrame();
				expect(transition.isHidden).toBe(true);
			}

			await stepFrame();
			expect(transition.isHidden).toBe(false);

			cleanup();
		});

		it('should stay visible immediately when animations are disabled', async () => {
			mockAnimationFrames();

			const { transition, cleanup } = await runBordaTransition({
				animation: { isEnabled: false }
			});

			expect(transition.isHidden).toBe(false);

			cleanup();
		});

		it('should expose hasGlide true when tooltip transition is glide', async () => {
			mockAnimationFrames();

			const { transition, cleanup } = await runBordaTransition({
				animation: {
					tooltip: { transition: BordaTooltipTransition.GLIDE }
				}
			});

			expect(transition.hasGlide).toBe(true);

			cleanup();
		});
	});

	describe('case handling', () => {
		it('should hold outgoing step until handleExitComplete and never blip isHidden false mid-swap', async () => {
			const { frames, stepFrame } = mockAnimationFrames();

			let resolveNextScroll = () => {};

			const { transition, scrollTo, setStep, cleanup } = await runBordaTransition();

			for (let frame = 0; frame < INITIAL_REVEAL_SETTLE_FRAMES; frame += 1) {
				await stepFrame();
			}

			expect(transition.isHidden).toBe(false);

			scrollTo.mockImplementationOnce(
				() =>
					new Promise<void>((resolve) => {
						resolveNextScroll = resolve;
					})
			);

			const nextTarget = document.createElement('div');

			await setStep(2, nextTarget);

			/** Outgoing step content stays mounted while the exit animation runs. */
			expect(transition.isHidden).toBe(true);
			expect(transition.displayed.currentStep).toBe(1);

			transition.handleExitComplete();
			flushSync();

			/** Swapped synchronously to step 2 without ever dropping `isHidden` to `false`. */
			expect(transition.displayed.currentStep).toBe(2);
			expect(transition.displayed.target).toBe(nextTarget);
			expect(transition.isHidden).toBe(true);

			await vi.waitFor(() => {
				expect(scrollTo).toHaveBeenCalledTimes(2);
			});

			resolveNextScroll();

			await vi.waitFor(() => {
				expect(frames.size).toBe(1);
			});

			await stepFrame();

			expect(transition.isHidden).toBe(false);

			cleanup();
		});

		it('should skip overlay transition delay when tourOverlay is disabled', async () => {
			vi.useFakeTimers();
			const { stepFrame } = mockAnimationFrames();

			const { transition, setStep, cleanup } = await runBordaTransition({
				config: { tourOverlay: false },
				animation: {
					tooltip: { exit: AnimationEffect.NONE },
					overlay: { transitionDuration: 500 }
				}
			});

			for (let frame = 0; frame < INITIAL_REVEAL_SETTLE_FRAMES; frame += 1) {
				await stepFrame();
			}

			expect(transition.isHidden).toBe(false);

			await setStep(2, document.createElement('div'));
			await stepFrame();

			/** Reveals right after scroll + 1 frame without waiting 500ms for a disabled overlay. */
			expect(transition.isHidden).toBe(false);

			cleanup();
		});

		it('should respect tourOverlay.isAnimated and tourTooltip overrides from config', async () => {
			vi.useFakeTimers();
			const { stepFrame } = mockAnimationFrames();

			const { transition, setStep, cleanup } = await runBordaTransition({
				config: {
					tourOverlay: { isAnimated: false },
					tourTooltip: { animation: false, hasGlide: true }
				},
				animation: {
					overlay: { transitionDuration: 500 }
				}
			});

			expect(transition.hasGlide).toBe(true);

			for (let frame = 0; frame < INITIAL_REVEAL_SETTLE_FRAMES; frame += 1) {
				await stepFrame();
			}

			expect(transition.isHidden).toBe(false);

			await setStep(2, document.createElement('div'));

			/** Swaps immediately without waiting for tooltip exit or disabled overlay transition. */
			expect(transition.displayed.currentStep).toBe(2);

			cleanup();
		});

		it('should swap immediately and reveal in parallel with scroll in during-scroll mode', async () => {
			const { stepFrame } = mockAnimationFrames();

			let resolveScroll = () => {};

			const { transition, setStep, cleanup } = await runBordaTransition({
				scroll: {
					scrollTo: () =>
						new Promise<void>((resolve) => {
							resolveScroll = resolve;
						})
				},
				animation: {
					tooltip: {
						appearance: BordaScrollAppearance.DURING_SCROLL
					}
				}
			});

			for (let frame = 0; frame < INITIAL_REVEAL_SETTLE_FRAMES; frame += 1) {
				await stepFrame();
			}

			/** Revealed before scroll finishes because appearance is `during-scroll`. */
			expect(transition.isHidden).toBe(false);

			const nextTarget = document.createElement('div');

			await setStep(2, nextTarget);

			expect(transition.displayed.currentStep).toBe(2);
			expect(transition.isHidden).toBe(false);

			resolveScroll();
			cleanup();
		});

		it('should mark isHidden true and freeze displayed step when visibility.isHidden becomes true', async () => {
			const { stepFrame } = mockAnimationFrames();

			const { transition, setVisibilityHidden, setStep, cleanup } = await runBordaTransition();

			for (let frame = 0; frame < INITIAL_REVEAL_SETTLE_FRAMES; frame += 1) {
				await stepFrame();
			}

			expect(transition.isHidden).toBe(false);

			await setVisibilityHidden(true);

			expect(transition.isHidden).toBe(true);

			await setStep(2, document.createElement('div'));
			transition.handleExitComplete();

			expect(transition.displayed.currentStep).toBe(1);

			cleanup();
		});

		it('should update displayed config without re-triggering auto-scroll', async () => {
			const { stepFrame } = mockAnimationFrames();

			const { transition, scrollTo, setConfig, cleanup } = await runBordaTransition();

			for (let frame = 0; frame < INITIAL_REVEAL_SETTLE_FRAMES; frame += 1) {
				await stepFrame();
			}

			expect(scrollTo).toHaveBeenCalledTimes(1);

			await setConfig({ size: ComponentSize.LG });

			expect(transition.displayed.config.size).toBe(ComponentSize.LG);
			expect(scrollTo).toHaveBeenCalledTimes(1);

			cleanup();
		});
	});

	describe('edge cases', () => {
		it('should fall back to timer swap when handleExitComplete never fires', async () => {
			vi.useFakeTimers();
			const { stepFrame } = mockAnimationFrames();

			const exitDuration = 180;

			const { transition, setStep, cleanup } = await runBordaTransition({
				animation: {
					tooltip: {
						exit: AnimationEffect.FADE,
						exitDuration
					}
				}
			});

			for (let frame = 0; frame < INITIAL_REVEAL_SETTLE_FRAMES; frame += 1) {
				await stepFrame();
			}

			await setStep(2, document.createElement('div'));

			expect(transition.displayed.currentStep).toBe(1);

			vi.advanceTimersByTime(exitDuration + TOOLTIP_EXIT_FALLBACK_PADDING);
			flushSync();

			expect(transition.displayed.currentStep).toBe(2);

			cleanup();
		});

		it('should cancel pending reveal frames on cleanup', async () => {
			const { frames, cancelSpy } = mockAnimationFrames();

			const { cleanup } = await runBordaTransition();

			expect(frames.size).toBe(1);

			cleanup();

			expect(cancelSpy).toHaveBeenCalledOnce();
			expect(frames.size).toBe(0);
		});
	});

	describe('consistency', () => {
		it('should maintain independent state across instances', async () => {
			const { stepFrame } = mockAnimationFrames();

			const first = await runBordaTransition({ animation: { isEnabled: true } });
			const second = await runBordaTransition({ animation: { isEnabled: false } });

			expect(first.transition.isHidden).toBe(true);
			expect(second.transition.isHidden).toBe(false);

			for (let frame = 0; frame < INITIAL_REVEAL_SETTLE_FRAMES; frame += 1) {
				await stepFrame();
			}

			expect(first.transition.isHidden).toBe(false);
			expect(second.transition.isHidden).toBe(false);

			first.cleanup();
			second.cleanup();
		});
	});
});
