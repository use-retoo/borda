<script lang="ts">
	import { onDestroy, onMount } from 'svelte';

	import { setBordaContext } from '@/entities/borda';
	import { BordaEvent } from '@/entities/event';
	import { useAnimator } from '@/shared/lib/animator';
	import { useFocusTrap } from '@/shared/lib/focus-trap';
	import { resolveScrollCssEasing } from '@/shared/lib/scroll-easing';
	import { BordaContainer } from '@/widgets/borda-container';
	import { BordaTourOverlay } from '@/widgets/borda-tour-overlay';

	import useBordaTransition from '../model/lib/useBordaTransition.svelte.js';

	import BordaTour from './BordaTour.svelte';

	import type { BordaApi, BordaProps } from '../model';

	const {
		config,
		controller,
		skip,
		scroll,
		animation,
		eventEmitter,
		mount,
		unmount,
		close
	}: BordaProps = $props();

	let bordaContainer: BordaContainer | null = $state(null);

	let bordaTourOverlay: BordaTourOverlay | null = $state(null);

	let bordaTour: BordaTour | null = $state(null);

	setBordaContext({
		get eventEmitter() {
			return eventEmitter;
		},
		mount: () => mount(),
		unmount: () => unmount(),
		close: () => close()
	});

	const containerAnimator = useAnimator({
		getIsAnimated: () => config.visibility?.isAnimated ?? true,
		getIsHidden: () => config.visibility?.isHidden ?? false,
		classNames: {
			hidden: 'rb-container--hidden',
			in: 'rb-fade-in',
			out: 'rb-fade-out'
		}
	});

	const transition = useBordaTransition({
		getConfig: () => config,
		getController: () => controller,
		getScroll: () => scroll,
		getAnimation: () => animation,
		getTourTooltip: () => tourComponents.tourTooltip
	});

	useFocusTrap({ getContainer: () => containerRoot });

	const rootClasses = $derived(['rb']);

	const containerRoot = $derived.by(() => bordaContainer?.getElements()?.root ?? null);

	/** Container chrome isn't per-step content, so it always tracks the live config. */
	const containerProps = $derived({
		...config.container,
		customClasses: {
			...config.container?.customClasses,
			root: [config.container?.customClasses?.root, containerAnimator.classes]
		}
	});

	const tourTooltipAnimation = $derived(animation.isEnabled ? animation.tooltip : false);

	const tourOverlayAnimation = $derived(animation.isEnabled ? animation.overlay : false);

	const displayed = $derived(transition.displayed);

	const isHidden = $derived(transition.isHidden);

	const hasGlide = $derived(transition.hasGlide);

	const size = $derived(displayed.config.size);

	const shape = $derived(displayed.config.shape);

	const activeScroll = $derived(displayed.config.scroll);

	const glideAnimation = $derived(resolveGlideAnimation());

	const tourOverlayProps = $derived(displayed.config.tourOverlay);

	const tourTooltipProps = $derived(displayed.config.tourTooltip);

	const tourImageProps = $derived(displayed.config.tourImage);

	const tourButtonsProps = $derived(displayed.config.tourButtons);

	const tourProgressProps = $derived(displayed.config.tourProgress);

	const tourSkipProps = $derived(displayed.config.tourSkip);

	const closeButtonProps = $derived(displayed.config.closeButton);

	const tourComponents = $derived.by(() => {
		const components = bordaTour?.getComponents();

		return {
			tourTooltip: components?.tourTooltip ?? null,
			tourImage: components?.tourImage ?? null,
			tourButtons: components?.tourButtons ?? null,
			tourSkip: components?.tourSkip ?? null,
			closeButton: components?.closeButton ?? null
		};
	});

	/** Resolves CSS glide duration and easing synchronized with the active scroll config. */
	function resolveGlideAnimation(): { duration: string | undefined; easing: string | undefined } {
		if (!animation.isEnabled || !activeScroll) {
			return { duration: undefined, easing: undefined };
		}

		const scrollDuration = activeScroll.duration;
		const duration =
			scrollDuration !== undefined && scrollDuration > 0 ? `${scrollDuration}ms` : undefined;
		const easing = resolveScrollCssEasing(activeScroll.easing);

		return { duration, easing };
	}

	/**
	 * Public API exposed via `bind:this` — grants access to the tour controller,
	 * mounted child components and the event bus.
	 */
	export const api: BordaApi = {
		get controller() {
			return controller;
		},
		get components() {
			return {
				container: bordaContainer!,
				tourOverlay: bordaTourOverlay,
				...tourComponents
			};
		},
		get events() {
			return eventEmitter;
		}
	};

	onMount(() => {
		mount();
	});

	onDestroy(() => {
		eventEmitter.emit(BordaEvent.ON_BORDA_DESTROY);
		eventEmitter.clear();
	});
</script>

<div
	class={rootClasses}
	style:--rb-tour-tooltip-glide-duration={glideAnimation.duration}
	style:--rb-tour-tooltip-glide-easing={glideAnimation.easing}
>
	<BordaContainer bind:this={bordaContainer} {...containerProps}>
		{#if controller.currentTarget && controller.step}
			{#if tourOverlayProps !== false}
				<BordaTourOverlay
					bind:this={bordaTourOverlay}
					targetElement={displayed.target}
					animation={tourOverlayAnimation}
					{...tourOverlayProps}
				/>
			{/if}

			{#if tourTooltipProps !== false}
				<BordaTour
					bind:this={bordaTour}
					step={displayed.step}
					currentTarget={displayed.target}
					currentStep={displayed.currentStep}
					totalSteps={controller.totalSteps}
					isSkipChecked={skip.isSkipped}
					{isHidden}
					{hasGlide}
					{size}
					{shape}
					{tourTooltipAnimation}
					{tourTooltipProps}
					{tourImageProps}
					{tourButtonsProps}
					{tourProgressProps}
					{tourSkipProps}
					{closeButtonProps}
					onPrev={controller.prev}
					onNext={controller.next}
					onFinish={controller.finish}
					onSkip={close}
					onSkipChange={skip.set}
					onExitComplete={transition.handleExitComplete}
				/>
			{/if}
		{/if}
	</BordaContainer>
</div>
