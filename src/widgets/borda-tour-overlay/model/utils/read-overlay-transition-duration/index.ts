import { parseCssDuration } from '../';
import { DEFAULT_OVERLAY_TRANSITION_DURATION } from '../../constants';

/**
 * Reads the effective transition duration (ms) from the element's CSS custom property
 * or computed `transition-duration`, falling back to {@link DEFAULT_OVERLAY_TRANSITION_DURATION}.
 */
export function readOverlayTransitionDuration(element: Element | null): number {
	if (!element) return DEFAULT_OVERLAY_TRANSITION_DURATION;

	if (element instanceof HTMLElement || element instanceof SVGElement) {
		const inlineDuration = parseCssDuration(
			element.style.getPropertyValue('--rb-tour-overlay-transition-duration').trim()
		);

		if (inlineDuration !== null) return inlineDuration;
	}

	const styles = getComputedStyle(element);

	const customDuration = parseCssDuration(
		styles.getPropertyValue('--rb-tour-overlay-transition-duration').trim()
	);

	if (customDuration !== null) return customDuration;

	const firstTransitionDuration = styles.transitionDuration.split(',')[0]?.trim() ?? '';
	const computedDuration = parseCssDuration(firstTransitionDuration);

	if (computedDuration !== null && computedDuration > 0) return computedDuration;

	return DEFAULT_OVERLAY_TRANSITION_DURATION;
}
