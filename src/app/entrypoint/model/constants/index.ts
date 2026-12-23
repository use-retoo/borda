/** Extra buffer (ms) added to `exitDuration` for the fallback swap timer when `animationend` never fires. */
export const TOOLTIP_EXIT_FALLBACK_PADDING = 100;

/** Animation frames waited before releasing initial reveal so mount layout/paint finishes cleanly. */
export const INITIAL_REVEAL_SETTLE_FRAMES = 2;

/** Animation frames waited on subsequent step reveals so DOM layout commits before CSS enter starts. */
export const REVEAL_SETTLE_FRAMES = 1;
