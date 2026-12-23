import type { BordaOverlaySpotlightRect } from '../index';

/** Minimal DOM bounding box required to measure a target spotlight cutout. */
export type BordaOverlayMeasuredRect = Pick<DOMRectReadOnly, 'left' | 'top' | 'width' | 'height'>;

/** Width and height dimensions of the overlay backdrop or viewport. */
export interface BordaOverlaySize {
	width: number;
	height: number;
}

/** Spatial cutout style parameters (padding and corner radius) of the spotlight. */
export interface BordaOverlaySpotlightStyle {
	padding: number;
	borderRadius: number;
}

/** Live target bounding rect paired with its spotlight padding and corner radius. */
export interface BordaOverlaySpotlightTarget {
	rect: BordaOverlayMeasuredRect;
	padding: number;
	borderRadius: number;
}

/** Dual viewport-space and document-space origin snapshots captured at transition start. */
export interface BordaOverlayTransitionOrigin {
	viewport: BordaOverlaySpotlightRect;
	document: BordaOverlaySpotlightRect;
}

/** Options for interpolating a spotlight frame in clamped viewport space (`fixed`/`sticky`). */
export interface BordaInterpolateAnchoredSpotlightOptions {
	progress: number;
	origin: BordaOverlaySpotlightRect;
	viewport: BordaOverlaySize;
	target: BordaOverlaySpotlightTarget;
}

/** Options for interpolating a spotlight frame in document space projected to viewport space. */
export interface BordaInterpolateDocumentSpotlightOptions {
	progress: number;
	origin: BordaOverlayTransitionOrigin;
	target: BordaOverlaySpotlightTarget;
}

/** Options for committing settled non-transitioning overlay geometry. */
export interface BordaOverlaySettledGeometryOptions {
	element: HTMLElement | null;
	overlayElement: SVGSVGElement | null;
	spotlight: BordaOverlaySpotlightStyle;
	isAnchored: boolean;
}

/** Options for resetting the overlay when no target element is active. */
export interface BordaOverlayResetOptions {
	spotlight: BordaOverlaySpotlightStyle;
	isAnchored: boolean;
}

/** Options for starting a rAF spotlight morph toward a new target element. */
export interface BordaOverlayStartTransitionOptions {
	element: HTMLElement;
	origin: BordaOverlaySpotlightRect;
	isAnchoredTransition: boolean;
}

/** Options for synchronizing overlay state on reactive target or style updates. */
export interface BordaOverlaySyncTargetOptions {
	element: HTMLElement | null;
	isAnchored: boolean;
	spotlight: BordaOverlaySpotlightStyle;
}
