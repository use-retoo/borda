// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';

import { GLIDE_SETTLE_FRAMES } from '../../constants';

import { runTooltipGlide } from './useTooltipGlide.harness.svelte.js';

/** Stubs `requestAnimationFrame` / `cancelAnimationFrame` with a manual frame queue. */
function mockAnimationFrames() {
	const frames = new Map<number, FrameRequestCallback>();
	let nextId = 1;

	const requestSpy = vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
		const id = nextId++;

		frames.set(id, cb);

		return id;
	});

	const cancelSpy = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation((id) => {
		frames.delete(id);
	});

	/** Runs the oldest queued animation frame callback, if any. */
	function step(time = 16) {
		const [entry] = frames;

		if (!entry) return;

		frames.delete(entry[0]);
		entry[1](time);
	}

	return { frames, requestSpy, cancelSpy, step };
}

afterEach(() => {
	vi.restoreAllMocks();
});

describe('useTooltipGlide', () => {
	describe('basic functionality', () => {
		it('should start inactive before settle frames complete', async () => {
			mockAnimationFrames();

			const { glide, cleanup } = await runTooltipGlide();

			expect(glide.isActive).toBe(false);

			cleanup();
		});

		it('should become active only after all settle frames complete', async () => {
			const { step } = mockAnimationFrames();

			const { glide, cleanup } = await runTooltipGlide();

			for (let frame = 0; frame < GLIDE_SETTLE_FRAMES - 1; frame += 1) {
				step();
				expect(glide.isActive).toBe(false);
			}

			step();
			expect(glide.isActive).toBe(true);

			cleanup();
		});
	});

	describe('case handling', () => {
		it('should remain inactive and schedule no frames when disabled', async () => {
			const { requestSpy } = mockAnimationFrames();

			const { glide, cleanup } = await runTooltipGlide({ isEnabled: false });

			expect(glide.isActive).toBe(false);
			expect(requestSpy).not.toHaveBeenCalled();

			cleanup();
		});

		it('should suppress glide across cssPosition switches until settle frames complete again', async () => {
			const { step } = mockAnimationFrames();

			const { glide, setCssPosition, cleanup } = await runTooltipGlide({ cssPosition: 'absolute' });

			for (let frame = 0; frame < GLIDE_SETTLE_FRAMES; frame += 1) {
				step();
			}

			expect(glide.isActive).toBe(true);

			await setCssPosition('fixed');
			expect(glide.isActive).toBe(false);

			for (let frame = 0; frame < GLIDE_SETTLE_FRAMES - 1; frame += 1) {
				step();
				expect(glide.isActive).toBe(false);
			}

			step();
			expect(glide.isActive).toBe(true);

			cleanup();
		});

		it('should deactivate immediately and cancel pending frames when disabled mid-settle', async () => {
			const { frames, cancelSpy } = mockAnimationFrames();

			const { glide, setEnabled, cleanup } = await runTooltipGlide({ isEnabled: true });

			expect(frames.size).toBe(1);

			await setEnabled(false);

			expect(glide.isActive).toBe(false);
			expect(cancelSpy).toHaveBeenCalledOnce();
			expect(frames.size).toBe(0);

			cleanup();
		});
	});

	describe('edge cases', () => {
		it('should cancel pending frames on cleanup', async () => {
			const { frames, cancelSpy } = mockAnimationFrames();

			const { glide, cleanup } = await runTooltipGlide();

			expect(frames.size).toBe(1);

			cleanup();

			expect(cancelSpy).toHaveBeenCalledOnce();
			expect(frames.size).toBe(0);
			expect(glide.isActive).toBe(false);
		});
	});

	describe('consistency', () => {
		it('should maintain independent state across instances', async () => {
			const { step } = mockAnimationFrames();

			const first = await runTooltipGlide({ isEnabled: true });
			const second = await runTooltipGlide({ isEnabled: false });

			for (let frame = 0; frame < GLIDE_SETTLE_FRAMES; frame += 1) {
				step();
			}

			expect(first.glide.isActive).toBe(true);
			expect(second.glide.isActive).toBe(false);

			first.cleanup();
			second.cleanup();
		});
	});
});
