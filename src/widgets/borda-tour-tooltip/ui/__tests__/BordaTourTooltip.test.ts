import { render, screen } from '@testing-library/svelte';
import { flushSync } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { AnimationEffect, ComponentPlacement } from '@/shared/enums';
import { swipe } from '@/shared/lib/swipe-touch/model/lib/__tests__/useSwipeTouch.utils';

import BordaTourTooltip from '../BordaTourTooltip.svelte';

vi.mock('@/shared/lib/animator', async () => {
	const { createAnimatorMock } =
		await import('@/shared/lib/animator/model/lib/__tests__/useAnimator.utils');

	return { useAnimator: createAnimatorMock };
});

vi.mock('@/widgets/borda-tour-tooltip/model', async (importOriginal) => {
	const actual = await importOriginal<typeof import('@/widgets/borda-tour-tooltip/model')>();

	return {
		...actual,
		useTooltipPosition: () => ({
			top: 100,
			left: 50,
			arrowOffset: 20,
			cssPosition: 'absolute',
			effectivePlacement: ComponentPlacement.BOTTOM_START
		}),
		useTooltipArrow: () => ({
			side: 'top',
			classes: ['rb-tour-tooltip__arrow', 'rb-tour-tooltip__arrow--top']
		})
	};
});

/** Stubs `requestAnimationFrame` with a manual frame queue for deterministic glide tests. */
function mockAnimationFrames() {
	const frames: FrameRequestCallback[] = [];

	vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
		frames.push(cb);

		return frames.length;
	});

	/** Flushes the next queued frame and forces synchronous Svelte DOM updates. */
	function step(time = 16) {
		frames.shift()?.(time);
		flushSync();
	}

	return { frames, step };
}

afterEach(() => {
	vi.restoreAllMocks();
});

describe('BordaTourTooltip', () => {
	describe('rendering', () => {
		it('renders a div with rb-tour-tooltip class', () => {
			const { container } = render(BordaTourTooltip);

			expect(container.querySelector('.rb-tour-tooltip')).toBeInTheDocument();
		});

		it('renders title text', () => {
			render(BordaTourTooltip, { props: { title: 'Welcome' } });

			expect(screen.getByText('Welcome')).toBeInTheDocument();
		});

		it('renders description text', () => {
			render(BordaTourTooltip, { props: { description: 'Get started' } });

			expect(screen.getByText('Get started')).toBeInTheDocument();
		});

		it('renders title and description together', () => {
			render(BordaTourTooltip, {
				props: { title: 'Step 1', description: 'Click here' }
			});

			expect(screen.getByText('Step 1')).toBeInTheDocument();
			expect(screen.getByText('Click here')).toBeInTheDocument();
		});

		it('does not render title when not provided', () => {
			const { container } = render(BordaTourTooltip);

			expect(container.querySelector('.rb-tour-tooltip__title')).not.toBeInTheDocument();
		});

		it('does not render description when not provided', () => {
			const { container } = render(BordaTourTooltip);

			expect(container.querySelector('.rb-tour-tooltip__description')).not.toBeInTheDocument();
		});

		it('renders arrow element', () => {
			const { container } = render(BordaTourTooltip);

			expect(container.querySelector('.rb-tour-tooltip__arrow')).toBeInTheDocument();
		});

		it('has rb-tour-tooltip__header when title is provided', () => {
			const { container } = render(BordaTourTooltip, { props: { title: 'Hi' } });

			expect(container.querySelector('.rb-tour-tooltip__header')).toBeInTheDocument();
		});

		it('applies custom class', () => {
			const { container } = render(BordaTourTooltip, {
				props: { customClasses: { root: 'my-tooltip' } }
			});

			expect(container.querySelector('.rb-tour-tooltip')).toHaveClass('my-tooltip');
		});

		it('applies custom title class', () => {
			const { container } = render(BordaTourTooltip, {
				props: { title: 'Test', customClasses: { title: 'my-title' } }
			});

			expect(container.querySelector('.rb-tour-tooltip__title')).toHaveClass('my-title');
		});

		it('applies custom description class', () => {
			const { container } = render(BordaTourTooltip, {
				props: { description: 'Test', customClasses: { description: 'my-desc' } }
			});

			expect(container.querySelector('.rb-tour-tooltip__description')).toHaveClass('my-desc');
		});
	});

	describe('animation', () => {
		it('applies animation effect class and CSS custom properties', () => {
			const { container } = render(BordaTourTooltip, {
				props: {
					animation: {
						enter: AnimationEffect.SCALE,
						exit: AnimationEffect.FADE,
						enterDuration: 220,
						exitDuration: 120,
						easing: 'ease-in'
					}
				}
			});

			const root = container.querySelector<HTMLDivElement>('.rb-tour-tooltip');

			expect(root).toHaveClass('rb-tour-tooltip--anim-scale');
			expect(root?.style.getPropertyValue('--rb-tour-tooltip-animation-duration')).toBe('220ms');
			expect(root?.style.getPropertyValue('--rb-tour-tooltip-animation-easing')).toBe('ease-in');
		});

		it('omits the effect modifier class when the active effect is none', () => {
			const { container } = render(BordaTourTooltip, {
				props: {
					animation: {
						enter: AnimationEffect.NONE,
						exit: AnimationEffect.FADE,
						enterDuration: 180,
						exitDuration: 120,
						easing: 'linear'
					}
				}
			});

			const root = container.querySelector<HTMLDivElement>('.rb-tour-tooltip');

			expect(root).not.toHaveClass('rb-tour-tooltip--anim-none');
			expect(root?.style.getPropertyValue('--rb-tour-tooltip-animation-duration')).toBe('180ms');
			expect(root?.style.getPropertyValue('--rb-tour-tooltip-animation-easing')).toBe('linear');
		});

		it('omits animation CSS custom properties when animation is false', () => {
			const { container } = render(BordaTourTooltip, {
				props: { animation: false }
			});

			const root = container.querySelector<HTMLDivElement>('.rb-tour-tooltip');

			expect(root?.style.getPropertyValue('--rb-tour-tooltip-animation-duration')).toBe('');
			expect(root?.style.getPropertyValue('--rb-tour-tooltip-animation-easing')).toBe('');
		});
	});

	describe('swipe navigation', () => {
		it('calls onSwipeNext on a leftward swipe', () => {
			const onSwipeNext = vi.fn();

			const { container } = render(BordaTourTooltip, { props: { onSwipeNext } });

			swipe(container.querySelector('.rb-tour-tooltip')!, -100);

			expect(onSwipeNext).toHaveBeenCalledOnce();
		});

		it('calls onSwipePrev on a rightward swipe', () => {
			const onSwipePrev = vi.fn();

			const { container } = render(BordaTourTooltip, { props: { onSwipePrev } });

			swipe(container.querySelector('.rb-tour-tooltip')!, 100);

			expect(onSwipePrev).toHaveBeenCalledOnce();
		});

		it('does not call swipe callbacks when hasSwipeControl is false', () => {
			const onSwipeNext = vi.fn();
			const onSwipePrev = vi.fn();

			const { container } = render(BordaTourTooltip, {
				props: { hasSwipeControl: false, onSwipeNext, onSwipePrev }
			});

			const root = container.querySelector('.rb-tour-tooltip')!;

			swipe(root, -100);
			swipe(root, 100);

			expect(onSwipeNext).not.toHaveBeenCalled();
			expect(onSwipePrev).not.toHaveBeenCalled();
		});

		it('ignores a swipe shorter than the distance threshold', () => {
			const onSwipeNext = vi.fn();

			const { container } = render(BordaTourTooltip, { props: { onSwipeNext } });

			swipe(container.querySelector('.rb-tour-tooltip')!, -20);

			expect(onSwipeNext).not.toHaveBeenCalled();
		});

		it('ignores a swipe with excessive vertical travel', () => {
			const onSwipeNext = vi.fn();

			const { container } = render(BordaTourTooltip, { props: { onSwipeNext } });

			swipe(container.querySelector('.rb-tour-tooltip')!, -100, 100);

			expect(onSwipeNext).not.toHaveBeenCalled();
		});
	});

	describe('glide transitions', () => {
		it('enables rb-tour-tooltip--glide only after settle frames complete', () => {
			const { step } = mockAnimationFrames();

			const { container } = render(BordaTourTooltip, { props: { hasGlide: true } });
			const root = container.querySelector('.rb-tour-tooltip');

			expect(root).not.toHaveClass('rb-tour-tooltip--glide');

			step(16);
			expect(root).not.toHaveClass('rb-tour-tooltip--glide');

			step(32);
			expect(root).toHaveClass('rb-tour-tooltip--glide');
		});

		it('does not enable rb-tour-tooltip--glide when hasGlide is false', () => {
			const { frames } = mockAnimationFrames();

			const { container } = render(BordaTourTooltip, { props: { hasGlide: false } });
			const root = container.querySelector('.rb-tour-tooltip');

			expect(root).not.toHaveClass('rb-tour-tooltip--glide');
			expect(frames).toHaveLength(0);
		});
	});
});
