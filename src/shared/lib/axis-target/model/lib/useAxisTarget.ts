import type { ResolveAxisTargetOptions, UseAxisTargetReturns } from '../types';

/**
 * Composable that resolves the alignment-driven scroll position for one axis.
 *
 * Computes the target scroll offset that brings an element into the desired
 * alignment within its viewport on a single axis (horizontal or vertical).
 *
 * @returns Stateless API exposing a `resolve` method.
 */
export default function useAxisTarget(): UseAxisTargetReturns {
	/** Computes the pure scroll delta for the given element/viewport metrics and alignment. */
	function resolveDelta(options: ResolveAxisTargetOptions): number {
		const { alignment, viewport, element } = options;

		const elementEnd = element.start + element.size;

		switch (alignment) {
			case 'start':
				return element.start;
			case 'end':
				return elementEnd - viewport.size;
			case 'center':
				return element.start + element.size / 2 - viewport.size / 2;
			case 'nearest':
			default:
				if (element.start >= 0 && elementEnd <= viewport.size) return 0;
				if (element.start < 0) return element.start;

				return elementEnd - viewport.size;
		}
	}

	function resolve(options: ResolveAxisTargetOptions): number {
		return options.viewport.scroll + resolveDelta(options);
	}

	return { resolve };
}
