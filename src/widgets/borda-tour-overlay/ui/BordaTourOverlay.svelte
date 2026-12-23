<script lang="ts">
	import { onMount } from 'svelte';

	import { getBordaContext } from '@/entities/borda';
	import { BordaEvent } from '@/entities/event';
	import { formatComponentStyles } from '@/shared/utils';

	import { useOverlay } from '../model';

	import type {
		BordaTourOverlayElements,
		BordaTourOverlayEvents,
		BordaTourOverlayProps
	} from '../model';

	let {
		id,
		targetElement = null,
		padding = 12,
		borderRadius = 8,
		isAnimated = true,
		animation,
		hasCloseOnBackdropClick = false,
		aria = { ariaLabel: 'Close' },
		customClasses,
		customStyles,
		onClose
	}: Partial<BordaTourOverlayProps & BordaTourOverlayEvents> = $props();

	const { eventEmitter, close } = getBordaContext();

	let rootElement: SVGSVGElement | null = $state(null);

	let backdropElement: SVGPathElement | null = $state(null);

	let isEnterSettled = $state(false);

	const overlay = useOverlay({
		getTargetElement: () => targetElement,
		getOverlayElement: () => rootElement,
		getBackdropElement: () => backdropElement,
		getBorderRadius: () => borderRadius,
		getPadding: () => padding,
		getIsAnimated: () => isOverlayAnimated
	});

	/** Enables the initial backdrop fade-in animation on mount when animations are active. */
	const isEnterAnimated = $derived(isAnimated && animation !== false);

	/** Whether spotlight transitions between targets have a non-zero duration. */
	const isTransitionAnimated = $derived(!animation || animation.transitionDuration > 0);

	/** Enables smooth spotlight morphing between targets when both animations and duration are active. */
	const isOverlayAnimated = $derived(isEnterAnimated && isTransitionAnimated);

	const activeAnimation = $derived.by(() => {
		if (!animation) {
			return {
				duration: undefined,
				easing: undefined
			};
		}

		return {
			duration: `${animation.transitionDuration}ms`,
			easing: animation.easing
		};
	});

	const overlayViewBox = $derived(
		overlay.width > 0 && overlay.height > 0 ? `0 0 ${overlay.width} ${overlay.height}` : undefined
	);

	const rootClasses = $derived([
		'rb-tour-overlay',
		isEnterAnimated && !isEnterSettled && 'rb-tour-overlay--animated',
		customClasses?.root
	]);

	const rootStyles = $derived(formatComponentStyles(customStyles?.root));

	const backdropClasses = $derived([
		'rb-tour-overlay__backdrop',
		overlay.isTransitioning && 'rb-tour-overlay__backdrop--transitioning',
		customClasses?.backdrop
	]);

	const backdropStyles = $derived(formatComponentStyles(customStyles?.backdrop));

	/** Releases the mount fade-in modifier once the entrance animation completes. */
	function handleAnimationEnd(event: AnimationEvent) {
		if (event.target !== rootElement) return;

		isEnterSettled = true;
	}

	/** Clears the transitioning modifier once the CSS `d` transition finishes or cancels. */
	function handleTransitionEnd(event: TransitionEvent) {
		if (event.target !== backdropElement || event.propertyName !== 'd') return;

		overlay.finishTransition();
	}

	function onBackdropKeydown(event: KeyboardEvent) {
		if (event.key !== ' ') return;

		handleBackdropClick(event);
	}

	function handleBackdropClick(event: Event) {
		eventEmitter.emit(BordaEvent.ON_OVERLAY_CLICK, event);

		if (onClose) {
			onClose(event as MouseEvent);
			return;
		}

		if (hasCloseOnBackdropClick) {
			close();
		}
	}

	export function getElements(): BordaTourOverlayElements {
		return {
			root: rootElement,
			backdrop: backdropElement
		};
	}

	onMount(() => {
		rootElement?.addEventListener('click', handleBackdropClick);
		rootElement?.addEventListener('keydown', onBackdropKeydown);

		return () => {
			rootElement?.removeEventListener('click', handleBackdropClick);
			rootElement?.removeEventListener('keydown', onBackdropKeydown);
		};
	});
</script>

<svg
	{id}
	bind:this={rootElement}
	class={rootClasses}
	style={rootStyles}
	style:position={overlay.cssPosition}
	style:width="{overlay.width}px"
	style:height="{overlay.height}px"
	viewBox={overlayViewBox}
	onanimationend={handleAnimationEnd}
	xmlns="http://www.w3.org/2000/svg"
	preserveAspectRatio="none"
	role="button"
	tabindex="0"
	aria-label={aria?.ariaLabel}
	aria-labelledby={aria?.ariaLabelledby}
	aria-describedby={aria?.ariaDescribedby}
	aria-disabled={aria?.ariaDisabled}
	aria-expanded={aria?.ariaExpanded}
	aria-controls={aria?.ariaControls}
	aria-haspopup={aria?.ariaHaspopup}
	aria-pressed={aria?.ariaPressed}
>
	<path
		bind:this={backdropElement}
		class={backdropClasses}
		style={backdropStyles}
		style:--rb-tour-overlay-transition-duration={activeAnimation.duration}
		style:--rb-tour-overlay-transition-easing={activeAnimation.easing}
		ontransitionend={handleTransitionEnd}
		ontransitioncancel={handleTransitionEnd}
		d={overlay.backdropPath}
		fill-rule="evenodd"
	/>
</svg>
