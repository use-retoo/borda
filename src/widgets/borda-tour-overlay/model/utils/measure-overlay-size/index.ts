/**
 * Measures the backdrop SVG dimensions: layout viewport when anchored, or full
 * scrollable document otherwise (temporarily collapsing `overlayElement` when
 * provided so the SVG's own inline dimensions never latch extra scrollbars).
 */
export function measureOverlaySize(
	isAnchored: boolean,
	overlayElement: HTMLElement | SVGElement | null
): { width: number; height: number } {
	const doc = document.documentElement;

	const viewportW = doc.clientWidth || window.innerWidth;
	const viewportH = doc.clientHeight || window.innerHeight;

	if (isAnchored) {
		return { width: viewportW, height: viewportH };
	}

	const prevWidth = overlayElement?.style.width ?? '';
	const prevHeight = overlayElement?.style.height ?? '';

	if (overlayElement) {
		overlayElement.style.width = '0px';
		overlayElement.style.height = '0px';
	}

	const width = Math.max(doc.scrollWidth, viewportW);
	const height = Math.max(doc.scrollHeight, viewportH);

	if (overlayElement) {
		overlayElement.style.width = prevWidth;
		overlayElement.style.height = prevHeight;
	}

	return { width, height };
}
