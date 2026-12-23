// @vitest-environment jsdom
import { afterEach, describe, it, expect, vi } from 'vitest';

import { useBordaConfig } from '@/app/entrypoint';

import { useBordaScroll } from '../';
import { DEFAULT_SCROLL_CONFIG } from '../../constants';

/** Stubs an element's `getBoundingClientRect` with a fixed viewport rect. */
function mockRect(
	element: HTMLElement,
	rect: { top: number; left: number; width: number; height: number }
): HTMLElement {
	const full = {
		...rect,
		right: rect.left + rect.width,
		bottom: rect.top + rect.height,
		x: rect.left,
		y: rect.top
	};

	element.getBoundingClientRect = () => ({ ...full, toJSON: () => full }) as DOMRect;

	return element;
}

/** Stubs `requestAnimationFrame`, `cancelAnimationFrame`, and `window.scrollTo` for scroll animation tests. */
function mockScrollAnimation() {
	const frames: FrameRequestCallback[] = [];

	const requestSpy = vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
		frames.push(cb);

		return frames.length;
	});

	const cancelSpy = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});
	const scrollSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

	return { frames, requestSpy, cancelSpy, scrollSpy };
}

/** Extracts the `top` offset from a `window.scrollTo` mock call argument list. */
function readScrollTop(args: unknown[] | undefined): number {
	const first = args?.[0];

	if (typeof first === 'object' && first !== null && 'top' in first) {
		return typeof first.top === 'number' ? first.top : 0;
	}

	return typeof args?.[1] === 'number' ? args[1] : 0;
}

/** Stubs `window.matchMedia` to report the given reduced-motion preference. */
function mockReducedMotion(matches: boolean) {
	Object.defineProperty(window, 'matchMedia', {
		configurable: true,
		writable: true,
		value: vi.fn().mockReturnValue({ matches })
	});
}

afterEach(() => {
	vi.restoreAllMocks();
	Reflect.deleteProperty(window, 'matchMedia');
});

describe('useBordaScroll', () => {
	describe('enabled state', () => {
		it('should not be locked by default', () => {
			const config = useBordaConfig({ steps: [] });
			const { api } = useBordaScroll(config);

			expect(api.isLocked).toBe(false);
		});

		it('should not be scrolling initially', () => {
			const config = useBordaConfig({ steps: [] });
			const { api } = useBordaScroll(config);

			expect(api.isScrolling).toBe(false);
		});

		it('should merge the default scroll config into the store on apply()', () => {
			const config = useBordaConfig({ steps: [] });
			const scroll = useBordaScroll(config);

			scroll.apply();

			expect(config.getConfig().scroll).toEqual(DEFAULT_SCROLL_CONFIG);
		});

		it('should keep user overrides while filling defaults on apply()', () => {
			const config = useBordaConfig({
				steps: [],
				scroll: { duration: 1000, offset: { y: 40 } }
			});

			const scroll = useBordaScroll(config);
			scroll.apply();

			const resolved = config.getConfig().scroll;

			expect(resolved).toMatchObject({
				duration: 1000,
				offset: { x: 0, y: 40 },
				block: DEFAULT_SCROLL_CONFIG.block
			});
		});
	});

	describe('disabled state', () => {
		it('should not be locked when scroll is false', () => {
			const config = useBordaConfig({ steps: [], scroll: false });
			const { api } = useBordaScroll(config);

			expect(api.isLocked).toBe(false);
		});

		it('should leave the config untouched on apply() when disabled', () => {
			const config = useBordaConfig({ steps: [], scroll: false });
			const scroll = useBordaScroll(config);

			scroll.apply();

			expect(config.getConfig().scroll).toBe(false);
		});
	});

	describe('isLocked override', () => {
		it('should lock when isLocked: true is set explicitly', () => {
			const config = useBordaConfig({ steps: [], scroll: { isLocked: true } });
			const { api } = useBordaScroll(config);

			expect(api.isLocked).toBe(true);
		});
	});

	describe('scrollTo', () => {
		it('should be a no-op for a null element', async () => {
			const config = useBordaConfig({ steps: [] });
			const { api } = useBordaScroll(config);

			await api.scrollTo(null);

			expect(api.isScrolling).toBe(false);
		});

		it('should be a no-op when scroll is disabled', async () => {
			const config = useBordaConfig({ steps: [], scroll: false });
			const { api } = useBordaScroll(config);

			await api.scrollTo(document.createElement('div'));

			expect(api.isScrolling).toBe(false);
		});

		it('should scroll when the target fits but the tooltip overflows the viewport', async () => {
			const scrollSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

			const config = useBordaConfig({ steps: [], scroll: { duration: 0 } });
			const { api } = useBordaScroll(config);

			const target = mockRect(document.createElement('div'), {
				top: 100,
				left: 100,
				width: 100,
				height: 40
			});

			/** Target is on-screen, but the tooltip below it runs past the viewport bottom. */
			const tooltipRect = {
				top: 150,
				left: 100,
				width: 200,
				height: window.innerHeight
			};

			await api.scrollTo(target, tooltipRect);

			expect(scrollSpy).toHaveBeenCalled();

			scrollSpy.mockRestore();
		});

		it('should reveal the tooltip (not center the target) when the target is taller than the viewport', async () => {
			const scrollSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

			const config = useBordaConfig({ steps: [], scroll: { duration: 0 } });
			const { api } = useBordaScroll(config);

			/** Target taller than the viewport — its union with the tooltip can't fit. */
			const target = mockRect(document.createElement('div'), {
				top: 50,
				left: 100,
				width: 100,
				height: window.innerHeight + 200
			});

			const tooltipTop = target.getBoundingClientRect().bottom + 20;
			const tooltipHeight = 100;

			const tooltipRect = {
				top: tooltipTop,
				left: 100,
				width: 200,
				height: tooltipHeight
			};

			await api.scrollTo(target, tooltipRect);

			expect(scrollSpy).toHaveBeenCalledOnce();

			const scrollY = readScrollTop(scrollSpy.mock.calls[0]);

			/** After scrolling, the tooltip must end up fully inside the viewport. */
			const tooltipTopAfter = tooltipTop - scrollY;

			expect(tooltipTopAfter).toBeGreaterThanOrEqual(0);
			expect(tooltipTopAfter + tooltipHeight).toBeLessThanOrEqual(window.innerHeight);

			scrollSpy.mockRestore();
		});

		it('should pass behavior: instant to window.scrollTo so host smooth-scroll CSS does not jitter', async () => {
			const { frames, scrollSpy } = mockScrollAnimation();

			const config = useBordaConfig({
				steps: [],
				scroll: {
					duration: 300
				}
			});

			const { api } = useBordaScroll(config);

			const target = mockRect(document.createElement('div'), {
				top: 1500,
				left: 0,
				width: 100,
				height: 40
			});

			const pending = api.scrollTo(target);

			frames.at(-1)?.(100);

			expect(scrollSpy).toHaveBeenCalledWith(
				expect.objectContaining({
					behavior: 'instant'
				})
			);

			/** First frame advances immediately instead of issuing a zero-delta scroll. */
			expect(readScrollTop(scrollSpy.mock.calls[0])).toBeGreaterThan(0);

			frames.at(-1)?.(450);

			await pending;
		});

		it('should not scroll when target and tooltip both fit the viewport', async () => {
			const scrollSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

			const config = useBordaConfig({ steps: [], scroll: { duration: 0 } });
			const { api } = useBordaScroll(config);

			const target = mockRect(document.createElement('div'), {
				top: 100,
				left: 100,
				width: 100,
				height: 40
			});

			const tooltipRect = {
				top: 150,
				left: 100,
				width: 200,
				height: 80
			};

			await api.scrollTo(target, tooltipRect);

			expect(scrollSpy).not.toHaveBeenCalled();

			scrollSpy.mockRestore();
		});

		it('should keep isScrolling true when an earlier scrollTo is superseded by a newer one', async () => {
			const { frames } = mockScrollAnimation();

			const config = useBordaConfig({
				steps: [],
				scroll: {
					duration: 300
				}
			});

			const { api } = useBordaScroll(config);

			const targetA = mockRect(document.createElement('div'), {
				top: 1200,
				left: 0,
				width: 100,
				height: 40
			});

			const targetB = mockRect(document.createElement('div'), {
				top: 2000,
				left: 0,
				width: 100,
				height: 40
			});

			const first = api.scrollTo(targetA);
			const second = api.scrollTo(targetB);

			/** First promise resolves immediately on cancel, but the second scroll is still active. */
			await first;

			expect(api.isScrolling).toBe(true);

			/** Drive the second scroll's rAF ticks to completion. */
			frames.at(-1)?.(100);
			frames.at(-1)?.(450);

			await second;

			expect(api.isScrolling).toBe(false);
		});

		it('should cancel programmatic scroll on user wheel input when unlocked', async () => {
			const { cancelSpy } = mockScrollAnimation();

			const config = useBordaConfig({
				steps: [],
				scroll: {
					duration: 300,
					isLocked: false
				}
			});

			const { api } = useBordaScroll(config);

			const target = mockRect(document.createElement('div'), {
				top: 1500,
				left: 0,
				width: 100,
				height: 40
			});

			const pending = api.scrollTo(target);

			expect(api.isScrolling).toBe(true);

			window.dispatchEvent(new Event('wheel'));

			await pending;

			expect(api.isScrolling).toBe(false);
			expect(cancelSpy).toHaveBeenCalled();
		});

		it('should cancel programmatic scroll on user touchstart input when unlocked', async () => {
			const { cancelSpy } = mockScrollAnimation();

			const config = useBordaConfig({
				steps: [],
				scroll: {
					duration: 300,
					isLocked: false
				}
			});

			const { api } = useBordaScroll(config);

			const target = mockRect(document.createElement('div'), {
				top: 1500,
				left: 0,
				width: 100,
				height: 40
			});

			const pending = api.scrollTo(target);

			window.dispatchEvent(new Event('touchstart'));

			await pending;

			expect(api.isScrolling).toBe(false);
			expect(cancelSpy).toHaveBeenCalled();
		});

		it('should not cancel programmatic scroll on user wheel input when locked', async () => {
			const { frames, cancelSpy } = mockScrollAnimation();

			const config = useBordaConfig({
				steps: [],
				scroll: {
					duration: 300,
					isLocked: true
				}
			});

			const { api } = useBordaScroll(config);

			const target = mockRect(document.createElement('div'), {
				top: 1500,
				left: 0,
				width: 100,
				height: 40
			});

			const pending = api.scrollTo(target);

			window.dispatchEvent(new Event('wheel'));

			expect(api.isScrolling).toBe(true);
			expect(cancelSpy).not.toHaveBeenCalled();

			frames.at(-1)?.(0);
			frames.at(-1)?.(350);

			await pending;

			expect(api.isScrolling).toBe(false);
		});

		it('should jump immediately without rAF when prefers-reduced-motion is active', async () => {
			mockReducedMotion(true);
			const { requestSpy, scrollSpy } = mockScrollAnimation();

			const config = useBordaConfig({
				steps: [],
				scroll: {
					duration: 300
				}
			});

			const { api } = useBordaScroll(config);

			const target = mockRect(document.createElement('div'), {
				top: 1500,
				left: 0,
				width: 100,
				height: 40
			});

			await api.scrollTo(target);

			expect(scrollSpy).toHaveBeenCalledOnce();
			expect(requestSpy).not.toHaveBeenCalled();
			expect(api.isScrolling).toBe(false);
		});

		it('should clamp negative scroll targets to zero', async () => {
			const { scrollSpy } = mockScrollAnimation();

			const config = useBordaConfig({
				steps: [],
				scroll: {
					duration: 0,
					offset: {
						x: -500,
						y: -500
					}
				}
			});

			const { api } = useBordaScroll(config);

			const target = mockRect(document.createElement('div'), {
				top: -100,
				left: -100,
				width: 100,
				height: 40
			});

			await api.scrollTo(target);

			expect(scrollSpy).not.toHaveBeenCalled();
		});
	});

	describe('lifecycle', () => {
		it('should not throw on destroy()', () => {
			const config = useBordaConfig({ steps: [] });
			const scroll = useBordaScroll(config);

			scroll.apply();

			expect(() => scroll.destroy()).not.toThrow();
		});
	});
});
