import { prefersReducedMotion } from '../..';

/**
 * Resolves whether animations are effectively enabled for the given animation config.
 *
 * Returns `false` when disabled via `animation: false`, `animation.isEnabled: false`,
 * or when the OS/browser requests reduced motion.
 */
export function resolveIsAnimationEnabled(animation?: { isEnabled?: boolean } | false): boolean {
	return animation !== false && animation?.isEnabled !== false && !prefersReducedMotion();
}
