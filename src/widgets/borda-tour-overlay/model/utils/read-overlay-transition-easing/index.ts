import { parseCssEasing } from '../';
import { DEFAULT_OVERLAY_TRANSITION_EASING } from '../../constants';

/**
 * Reads the effective transition easing function from the element's CSS custom property,
 * falling back to {@link DEFAULT_OVERLAY_TRANSITION_EASING}.
 */
export function readOverlayTransitionEasing(element: Element | null): (progress: number) => number {
	const fallback = parseCssEasing(DEFAULT_OVERLAY_TRANSITION_EASING) ?? ((progress) => progress);

	if (!element) return fallback;

	if (element instanceof HTMLElement || element instanceof SVGElement) {
		const inlineEasing = parseCssEasing(
			element.style.getPropertyValue('--rb-tour-overlay-transition-easing')
		);

		if (inlineEasing) return inlineEasing;
	}

	const styles = getComputedStyle(element);
	const customEasing = parseCssEasing(
		styles.getPropertyValue('--rb-tour-overlay-transition-easing')
	);

	if (customEasing) return customEasing;

	const firstTimingFn = styles.transitionTimingFunction.split(',')[0]?.trim() ?? '';

	return parseCssEasing(firstTimingFn) ?? fallback;
}
