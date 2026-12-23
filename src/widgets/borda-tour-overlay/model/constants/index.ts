import type { BordaOverlaySpotlightRect } from '../types';

/** Fallback duration (ms) for the overlay spotlight transition, matched to `DEFAULT_SCROLL_CONFIG.duration`. */
export const DEFAULT_OVERLAY_TRANSITION_DURATION = 400;

/** Fallback CSS easing (`easeInOutQuad`) for the overlay spotlight transition. */
export const DEFAULT_OVERLAY_TRANSITION_EASING = 'cubic-bezier(0.45, 0, 0.55, 1)';

/** Nominal frame step (ms) seeded into the first rAF tick so spotlight motion begins without a 1-frame pause. */
export const OVERLAY_INITIAL_FRAME_MS = 16;

/** Binary-subdivision iterations used when solving `cubic-bezier` x(u) = t (`2^-12` precision). */
export const BEZIER_SOLVER_ITERATIONS = 12;

/** Convergence tolerance when solving `cubic-bezier` x(u) = t. */
export const BEZIER_SOLVER_EPSILON = 1e-4;

/** Zeroed spotlight geometry used before the first target measurement commits. */
export const EMPTY_OVERLAY_SPOTLIGHT: BordaOverlaySpotlightRect = {
	x: 0,
	y: 0,
	w: 0,
	h: 0,
	r: 0
};

/** Standard CSS timing-function keywords mapped to their `[x1, y1, x2, y2]` control points. */
export const CSS_EASING_KEYWORD_BEZIERS: Record<string, readonly [number, number, number, number]> =
	{
		ease: [0.25, 0.1, 0.25, 1],
		'ease-in': [0.42, 0, 1, 1],
		'ease-out': [0, 0, 0.58, 1],
		'ease-in-out': [0.42, 0, 0.58, 1]
	};

/** Matches CSS `cubic-bezier(x1, y1, x2, y2)` functional notation. */
export const CUBIC_BEZIER_PATTERN =
	/^cubic-bezier\(\s*(-?\d*\.?\d+)\s*,\s*(-?\d*\.?\d+)\s*,\s*(-?\d*\.?\d+)\s*,\s*(-?\d*\.?\d+)\s*\)$/i;
