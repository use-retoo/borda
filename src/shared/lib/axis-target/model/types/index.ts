/** Viewport scroll offset and size along a single coordinate axis. */
export interface AxisViewportMetrics {
	scroll: number;
	size: number;
}

/** Element start coordinate (viewport-relative) and size along a single coordinate axis. */
export interface AxisElementMetrics {
	start: number;
	size: number;
}

/** Options accepted by {@link UseAxisTargetReturns.resolve}. */
export interface ResolveAxisTargetOptions {
	alignment: ScrollLogicalPosition;
	viewport: AxisViewportMetrics;
	element: AxisElementMetrics;
}

/** Stateless API returned by {@link useAxisTarget}. */
export interface UseAxisTargetReturns {
	/** Resolves the target scroll offset that satisfies the requested axis alignment. */
	resolve: (options: ResolveAxisTargetOptions) => number;
}
