import { render, screen } from '@testing-library/svelte';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { getBordaContext } from '@/entities/borda';
import type { BordaContext } from '@/entities/borda';

import BordaTourOverlay from '../BordaTourOverlay.svelte';

const mockFinishTransition = vi.hoisted(() => vi.fn());

vi.mock('@/entities/borda', () => ({ getBordaContext: vi.fn() }));
vi.mock('@/widgets/borda-tour-overlay/model', async (importOriginal) => {
	const actual = await importOriginal<typeof import('@/widgets/borda-tour-overlay/model')>();

	return {
		...actual,
		useOverlay: () => ({
			width: 800,
			height: 600,
			backdropPath: 'M0,0H800V600H0Z',
			cssPosition: 'absolute',
			isTransitioning: false,
			finishTransition: mockFinishTransition
		})
	};
});

/** Dispatches a synthetic CSS transition event with the given `propertyName`. */
function dispatchTransitionEvent(
	element: Element | null,
	type: 'transitionend' | 'transitioncancel',
	propertyName: string
) {
	if (!element) {
		throw new Error('Expected backdrop element to be rendered');
	}

	const event = Object.assign(new Event(type, { bubbles: true }), { propertyName });

	element.dispatchEvent(event);
}

beforeEach(() => {
	mockFinishTransition.mockClear();

	Element.prototype.animate = vi.fn().mockReturnValue({
		finished: Promise.resolve(),
		cancel: vi.fn(),
		finish: vi.fn()
	});

	vi.mocked(getBordaContext).mockReturnValue({
		eventEmitter: {
			emit: vi.fn(),
			on: vi.fn(),
			off: vi.fn(),
			once: vi.fn(),
			remove: vi.fn(),
			clear: vi.fn()
		},
		mount: vi.fn(),
		unmount: vi.fn(),
		close: vi.fn()
	} as BordaContext);
});

describe('BordaTourOverlay', () => {
	describe('rendering', () => {
		it('renders an svg with button role', () => {
			render(BordaTourOverlay);

			expect(screen.getByRole('button')).toBeInTheDocument();
		});

		it('has rb-tour-overlay class', () => {
			const { container } = render(BordaTourOverlay);

			expect(container.querySelector('.rb-tour-overlay')).toBeInTheDocument();
		});

		it('renders a backdrop path', () => {
			const { container } = render(BordaTourOverlay);

			expect(container.querySelector('.rb-tour-overlay__backdrop')).toBeInTheDocument();
		});

		it('has default aria-label Close', () => {
			render(BordaTourOverlay);

			expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument();
		});

		it('is focusable', () => {
			render(BordaTourOverlay);

			expect(screen.getByRole('button')).toHaveAttribute('tabindex', '0');
		});

		it('applies custom class', () => {
			const { container } = render(BordaTourOverlay, {
				props: { customClasses: { root: 'my-overlay' } }
			});

			expect(container.querySelector('.rb-tour-overlay')).toHaveClass('my-overlay');
		});
	});

	describe('animation', () => {
		it('applies the animated modifier class by default', () => {
			const { container } = render(BordaTourOverlay);

			expect(container.querySelector('.rb-tour-overlay')).toHaveClass('rb-tour-overlay--animated');
		});

		it('omits the animated modifier class when animation is false', () => {
			const { container } = render(BordaTourOverlay, {
				props: { animation: false }
			});

			expect(container.querySelector('.rb-tour-overlay')).not.toHaveClass(
				'rb-tour-overlay--animated'
			);
		});

		it('omits the animated modifier class when isAnimated is false', () => {
			const { container } = render(BordaTourOverlay, {
				props: { isAnimated: false }
			});

			expect(container.querySelector('.rb-tour-overlay')).not.toHaveClass(
				'rb-tour-overlay--animated'
			);
		});

		it('keeps the animated entrance modifier when transitionDuration is 0', () => {
			const { container } = render(BordaTourOverlay, {
				props: {
					animation: {
						transitionDuration: 0,
						easing: 'linear'
					}
				}
			});

			expect(container.querySelector('.rb-tour-overlay')).toHaveClass('rb-tour-overlay--animated');
		});

		it('forwards animation CSS custom properties to the backdrop', () => {
			const { container } = render(BordaTourOverlay, {
				props: {
					animation: {
						transitionDuration: 500,
						easing: 'ease-in-out'
					}
				}
			});

			const backdrop = container.querySelector<SVGPathElement>('.rb-tour-overlay__backdrop');

			expect(backdrop?.style.getPropertyValue('--rb-tour-overlay-transition-duration')).toBe(
				'500ms'
			);
			expect(backdrop?.style.getPropertyValue('--rb-tour-overlay-transition-easing')).toBe(
				'ease-in-out'
			);
		});

		it('omits animation CSS custom properties when animation is false', () => {
			const { container } = render(BordaTourOverlay, {
				props: { animation: false }
			});

			const backdrop = container.querySelector<SVGPathElement>('.rb-tour-overlay__backdrop');

			expect(backdrop?.style.getPropertyValue('--rb-tour-overlay-transition-duration')).toBe('');
			expect(backdrop?.style.getPropertyValue('--rb-tour-overlay-transition-easing')).toBe('');
		});

		it('calls finishTransition when the backdrop d transition ends', () => {
			const { container } = render(BordaTourOverlay);
			const backdrop = container.querySelector('.rb-tour-overlay__backdrop');

			dispatchTransitionEvent(backdrop, 'transitionend', 'd');

			expect(mockFinishTransition).toHaveBeenCalledOnce();
		});

		it('calls finishTransition when the backdrop d transition cancels', () => {
			const { container } = render(BordaTourOverlay);
			const backdrop = container.querySelector('.rb-tour-overlay__backdrop');

			dispatchTransitionEvent(backdrop, 'transitioncancel', 'd');

			expect(mockFinishTransition).toHaveBeenCalledOnce();
		});

		it('ignores transitionend events for properties other than d', () => {
			const { container } = render(BordaTourOverlay);
			const backdrop = container.querySelector('.rb-tour-overlay__backdrop');

			dispatchTransitionEvent(backdrop, 'transitionend', 'opacity');

			expect(mockFinishTransition).not.toHaveBeenCalled();
		});
	});
});
