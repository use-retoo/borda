import { DEFAULT_OVERLAY_TRANSITION_DURATION } from '../constants';

import type { BordaOverlaySpotlightRect } from '../types';

/** Builds a rounded-rectangle SVG subpath for the spotlight cutout. */
export function buildSpotlightPath({ x, y, w, h, r }: BordaOverlaySpotlightRect): string {
	const cr = Math.min(r, w / 2, h / 2);

	return [
		`M ${x + cr} ${y}`,
		`H ${x + w - cr}`,
		`A ${cr} ${cr} 0 0 1 ${x + w} ${y + cr}`,
		`V ${y + h - cr}`,
		`A ${cr} ${cr} 0 0 1 ${x + w - cr} ${y + h}`,
		`H ${x + cr}`,
		`A ${cr} ${cr} 0 0 1 ${x} ${y + h - cr}`,
		`V ${y + cr}`,
		`A ${cr} ${cr} 0 0 1 ${x + cr} ${y}`,
		`Z`
	].join(' ');
}

/** Builds the full backdrop SVG path, optionally cutting out a spotlight rect. */
export function buildBackdropPath(
	width: number,
	height: number,
	spotlight: BordaOverlaySpotlightRect | null
): string {
	const outer = `M 0 0 H ${width} V ${height} H 0 Z`;

	if (!spotlight) return outer;

	return `${outer} ${buildSpotlightPath(spotlight)}`;
}

/** Parses a CSS time value (`"350ms"`, `"0.35s"`) into milliseconds, or `null` if invalid. */
export function parseCssDuration(raw: string): number | null {
	const value = Number.parseFloat(raw);

	if (Number.isNaN(value)) return null;

	return raw.endsWith('ms') ? value : value * 1000;
}

/**
 * Reads the effective transition duration (ms) from the element's CSS custom property
 * or computed `transition-duration`, falling back to {@link DEFAULT_OVERLAY_TRANSITION_DURATION}.
 */
export function readOverlayTransitionDuration(element: Element | null): number {
	if (!element) return DEFAULT_OVERLAY_TRANSITION_DURATION;

	const styles = getComputedStyle(element);

	const customDuration = parseCssDuration(
		styles.getPropertyValue('--rb-tour-overlay-transition-duration').trim()
	);

	if (customDuration !== null) return customDuration;

	const computedDuration = parseCssDuration(styles.transitionDuration.split(',')[0]?.trim() ?? '');

	return computedDuration && computedDuration > 0
		? computedDuration
		: DEFAULT_OVERLAY_TRANSITION_DURATION;
}
