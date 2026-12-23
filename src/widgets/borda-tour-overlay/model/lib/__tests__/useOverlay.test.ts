// @vitest-environment jsdom
import { flushSync } from 'svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { runOverlay } from './useOverlay.harness.svelte.js';

/** Creates a target element with a mocked bounding client rect. */
function createTarget(rect: { top: number; left: number; width: number; height: number }) {
	const element = document.createElement('div');

	vi.spyOn(element, 'getBoundingClientRect').mockReturnValue({
		...rect,
		right: rect.left + rect.width,
		bottom: rect.top + rect.height,
		x: rect.left,
		y: rect.top,
		toJSON: () => rect
	});

	return element;
}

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

	function stepFrame(time: number) {
		const batch = [...frames.values()];

		frames.clear();

		for (const cb of batch) {
			cb(time);
		}

		flushSync();
	}

	return { frames, cancelSpy, stepFrame };
}

beforeEach(() => {
	globalThis.ResizeObserver = class ResizeObserver {
		observe() {}
		unobserve() {}
		disconnect() {}
	};
});

afterEach(() => {
	vi.restoreAllMocks();
});

describe('useOverlay', () => {
	describe('basic functionality', () => {
		it('should snap directly to the initial target on mount without starting a transition', async () => {
			const { frames } = mockAnimationFrames();
			const first = createTarget({ left: 100, top: 200, width: 120, height: 40 });

			const { overlay, cleanup } = await runOverlay({
				target: first,
				padding: 10,
				borderRadius: 8
			});

			expect(overlay.isTransitioning).toBe(false);
			expect(frames.size).toBe(0);
			expect(overlay.backdropPath).toContain('M 98 190');

			cleanup();
		});

		it('should interpolate the spotlight path across rAF frames on target change (Safari-safe)', async () => {
			const { frames, stepFrame } = mockAnimationFrames();
			const first = createTarget({ left: 100, top: 100, width: 100, height: 40 });
			const second = createTarget({ left: 100, top: 500, width: 100, height: 40 });

			const { overlay, setTarget, cleanup } = await runOverlay({
				target: first,
				padding: 0,
				borderRadius: 0
			});

			const initialPath = overlay.backdropPath;

			expect(initialPath).toContain('M 100 100 H 200 V 140 H 100 Z');

			await setTarget(second);

			/** Morphs in a lightweight fixed viewport SVG, then hands back to absolute when settled. */
			expect(overlay.cssPosition).toBe('fixed');
			expect(overlay.isTransitioning).toBe(true);
			expect(frames.size).toBe(1);

			/** Frame 1 advances immediately past initialPath without snapping to final destination. */
			stepFrame(100);
			const midPath = overlay.backdropPath;

			expect(midPath).not.toBe(initialPath);
			expect(midPath).not.toContain('M 100 500 H 200 V 540 H 100 Z');
			expect(overlay.isTransitioning).toBe(true);

			/** Final frame commits exact destination coordinates and hands back to absolute. */
			stepFrame(550);

			expect(overlay.cssPosition).toBe('absolute');
			expect(overlay.isTransitioning).toBe(false);
			expect(overlay.backdropPath).toContain('M 100 500 H 200 V 540 H 100 Z');

			cleanup();
		});
	});

	describe('case handling', () => {
		it('should snap immediately on target change when isAnimated is false', async () => {
			const { frames } = mockAnimationFrames();
			const first = createTarget({ left: 100, top: 100, width: 100, height: 40 });
			const second = createTarget({ left: 100, top: 500, width: 100, height: 40 });

			const { overlay, setTarget, cleanup } = await runOverlay({
				target: first,
				padding: 0,
				borderRadius: 0,
				isAnimated: false
			});

			await setTarget(second);

			expect(overlay.isTransitioning).toBe(false);
			expect(frames.size).toBe(0);
			expect(overlay.backdropPath).toContain('M 100 500 H 200 V 540 H 100 Z');

			cleanup();
		});

		it('should transition in fixed viewport space and hand off to settled fixed position for fixed targets', async () => {
			const { frames, stepFrame } = mockAnimationFrames();
			const docTarget = createTarget({ left: 100, top: 200, width: 100, height: 40 });
			const fixedTarget = createTarget({ left: 20, top: 20, width: 80, height: 30 });

			fixedTarget.style.position = 'fixed';

			const { overlay, setTarget, cleanup } = await runOverlay({
				target: docTarget,
				padding: 0,
				borderRadius: 0
			});

			expect(overlay.cssPosition).toBe('absolute');

			await setTarget(fixedTarget);

			/** Morphs in fixed viewport space across coordinate systems without flinging. */
			expect(overlay.cssPosition).toBe('fixed');
			expect(overlay.isTransitioning).toBe(true);
			expect(frames.size).toBe(1);

			stepFrame(100);
			stepFrame(550);

			expect(overlay.cssPosition).toBe('fixed');
			expect(overlay.isTransitioning).toBe(false);
			expect(overlay.backdropPath).toContain('M 20 20 H 100 V 50 H 20 Z');

			cleanup();
		});

		it('should smoothly redirect from the current mid-flight position when interrupted', async () => {
			const { stepFrame } = mockAnimationFrames();
			const first = createTarget({ left: 0, top: 0, width: 100, height: 40 });
			const second = createTarget({ left: 0, top: 400, width: 100, height: 40 });
			const third = createTarget({ left: 0, top: 800, width: 100, height: 40 });

			const { overlay, setTarget, cleanup } = await runOverlay({
				target: first,
				padding: 0,
				borderRadius: 0
			});

			await setTarget(second);
			stepFrame(100);

			const interruptedPath = overlay.backdropPath;

			/** Redirect to third target mid-flight — must not snap to second target (400) first. */
			await setTarget(third);

			expect(overlay.backdropPath).toBe(interruptedPath);
			expect(overlay.isTransitioning).toBe(true);

			/** First frame of redirected transition starts from interrupted position, then finishes at 800. */
			stepFrame(600);
			expect(overlay.isTransitioning).toBe(true);

			stepFrame(1050);
			expect(overlay.backdropPath).toContain('M 0 800 H 100 V 840 H 0 Z');
			expect(overlay.isTransitioning).toBe(false);

			cleanup();
		});

		it('should keep spotlight inside viewport during concurrent long page scrolls', async () => {
			const { stepFrame } = mockAnimationFrames();

			let currentScrollY = 0;

			vi.spyOn(window, 'scrollY', 'get').mockImplementation(() => currentScrollY);

			const first = createTarget({ left: 100, top: 100, width: 100, height: 40 });
			const second = document.createElement('div');

			vi.spyOn(second, 'getBoundingClientRect').mockImplementation(() => {
				const top = 3200 - currentScrollY;

				return {
					left: 100,
					top,
					width: 100,
					height: 40,
					right: 200,
					bottom: top + 40,
					x: 100,
					y: top,
					toJSON: () => ({ left: 100, top, width: 100, height: 40 })
				};
			});

			const { overlay, setTarget, cleanup } = await runOverlay({
				target: first,
				padding: 0,
				borderRadius: 0
			});

			await setTarget(second);

			/** Seed startTime at t = 100 (progress ~ 16 / 400). */
			stepFrame(100);

			/** Early fast ease-out scroll jump (scrollY jumps to 1800 while overlay progress is only ~25%): never pulls above 100. */
			currentScrollY = 1800;
			stepFrame(184);

			const earlyMatch = /Z M 100 (-?\d+(?:\.\d+)?)/.exec(overlay.backdropPath);
			const earlySpotY = Number(earlyMatch?.[1]);

			expect(earlySpotY).toBeGreaterThanOrEqual(100);

			/** Mid-scroll (50% of 400ms -> t = 284, scrollY at 50% of 2850 = 1425): spotlight stays smoothly between 100 and 350. */
			currentScrollY = 1425;
			stepFrame(284);

			const match = /Z M 100 (-?\d+(?:\.\d+)?)/.exec(overlay.backdropPath);
			const midSpotY = Number(match?.[1]);

			expect(midSpotY).toBeGreaterThan(100);
			expect(midSpotY).toBeLessThan(350);

			/** Scroll and spotlight finish together at scrollY = 2850 (document y = 3200). */
			currentScrollY = 2850;
			stepFrame(600);

			expect(overlay.cssPosition).toBe('absolute');
			expect(overlay.isTransitioning).toBe(false);
			expect(overlay.backdropPath).toContain('M 100 3200 H 200 V 3240 H 100 Z');

			cleanup();
		});
	});

	describe('edge cases', () => {
		it('should cancel pending rAF on cleanup', async () => {
			const { frames, cancelSpy } = mockAnimationFrames();
			const first = createTarget({ left: 0, top: 0, width: 100, height: 40 });
			const second = createTarget({ left: 0, top: 400, width: 100, height: 40 });

			const { setTarget, cleanup } = await runOverlay({ target: first });

			await setTarget(second);
			expect(frames.size).toBe(1);

			cleanup();

			expect(cancelSpy).toHaveBeenCalledOnce();
			expect(frames.size).toBe(0);
		});
	});

	describe('consistency', () => {
		it('should maintain independent state across instances', async () => {
			mockAnimationFrames();
			const first = createTarget({ left: 10, top: 10, width: 50, height: 20 });
			const second = createTarget({ left: 80, top: 90, width: 60, height: 30 });

			const a = await runOverlay({ target: first, padding: 0, borderRadius: 0 });
			const b = await runOverlay({ target: second, padding: 0, borderRadius: 0 });

			expect(a.overlay.backdropPath).toContain('M 10 10 H 60 V 30 H 10 Z');
			expect(b.overlay.backdropPath).toContain('M 80 90 H 140 V 120 H 80 Z');

			a.cleanup();
			b.cleanup();
		});
	});
});
