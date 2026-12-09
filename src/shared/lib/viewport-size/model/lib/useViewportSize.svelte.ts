import { isBrowser } from '@/shared/utils';

import type { UseViewportSizeReturns } from '../types';

/**
 * Tracks the viewport size reactively.
 *
 * Uses {@link ResizeObserver} on `document.documentElement` so updates fire only
 * when the layout viewport actually changes size (resize, orientation change) —
 * not on every scroll frame. That keeps position consumers from recomputing
 * while the page scrolls.
 *
 * @returns Reactive `width` and `height` of the current viewport.
 */
export default function useViewportSize(): UseViewportSizeReturns {
	let width = $state(isBrowser ? getViewportWidth() : 0);

	let height = $state(isBrowser ? getViewportHeight() : 0);

	/** Reads the layout viewport width (excluding vertical scrollbar track). */
	function getViewportWidth(): number {
		return document.documentElement.clientWidth || window.innerWidth;
	}

	/** Reads the layout viewport height (excluding horizontal scrollbar track). */
	function getViewportHeight(): number {
		return document.documentElement.clientHeight || window.innerHeight;
	}

	/** Reads the current layout viewport size into the reactive state. */
	function readSize() {
		width = getViewportWidth();
		height = getViewportHeight();
	}

	$effect(() => {
		if (!isBrowser) return;

		const observer = new ResizeObserver(readSize);

		observer.observe(document.documentElement);

		return () => observer.disconnect();
	});

	return {
		get width() {
			return width;
		},
		get height() {
			return height;
		}
	};
}
