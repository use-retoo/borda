import { flushSync, tick } from 'svelte';

import useOverlay from '../useOverlay.svelte.js';

import type { UseOverlayReturns } from '../../types';

/** Runs `useOverlay` inside a manual effect root, mirroring how it runs inside a mounted component. */
export async function runOverlay(
	options: {
		target?: HTMLElement | null;
		backdropElement?: SVGPathElement | null;
		borderRadius?: number;
		padding?: number;
		isAnimated?: boolean;
	} = {}
) {
	let targetElement = $state<HTMLElement | null>(options.target ?? null);

	let borderRadius = $state(options.borderRadius ?? 8);

	const padding = options.padding ?? 12;

	const isAnimated = options.isAnimated ?? true;

	const state: { overlay: UseOverlayReturns | null } = { overlay: null };

	async function setTarget(value: HTMLElement | null) {
		targetElement = value;
		flushSync();
		await tick();
	}

	async function setBorderRadius(value: number) {
		borderRadius = value;
		flushSync();
		await tick();
	}

	const cleanup = $effect.root(() => {
		state.overlay = useOverlay({
			getTargetElement: () => targetElement,
			getBackdropElement: () => options.backdropElement ?? null,
			getBorderRadius: () => borderRadius,
			getPadding: () => padding,
			getIsAnimated: () => isAnimated
		});
	});

	flushSync();

	await tick();

	if (!state.overlay) {
		throw new Error('useOverlay failed to initialize');
	}

	return {
		overlay: state.overlay,
		setTarget,
		setBorderRadius,
		cleanup
	};
}
