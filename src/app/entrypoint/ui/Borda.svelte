<script lang="ts">
	import { onDestroy, onMount, tick, untrack } from 'svelte';

	import { setBordaContext } from '@/entities/borda';
	import { BordaEvent } from '@/entities/event';
	import { AnimationEffect } from '@/shared/enums';
	import { useAnimator } from '@/shared/lib/animator';
	import { useFocusTrap } from '@/shared/lib/focus-trap';
	import { useTransitionDelay } from '@/shared/lib/transition-delay';
	import { BordaContainer } from '@/widgets/borda-container';
	import { BordaTourOverlay } from '@/widgets/borda-tour-overlay';

	import { TOOLTIP_EXIT_FALLBACK_PADDING } from '../model/constants';
	import { BordaScrollAppearance, BordaTooltipTransition } from '../modules';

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

	/**
	 * Latches hidden across the async gap before `scroll.isScrolling` takes over,
	 * so the tooltip doesn't flash un-hidden at its new position.
	 *
	 * Starts latched: the widget is mounted per tour, so the first step's scroll is
	 * always pending on the very first render. Rendering hidden from the start makes
	 * the tooltip skip the exit animation it has nothing to exit from, and simply
	 * fade in once the scroll settles.
	 */
	let isScrollPending = $state(true);

	/**
	 * Seeded once from the initial step so the first render has content;
	 * kept in sync by the effect below.
	 */
	let displayed = $state({
		step: untrack(() => controller.step),
		target: untrack(() => controller.currentTarget),
		currentStep: untrack(() => controller.currentStep),
		config: untrack(() => config)
	});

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

	const overlayTransition = useTransitionDelay({
		getTrigger: () => controller.currentStep,
		getDuration: () =>
			Math.max(
				animation.overlay.transitionDuration,
				hasTooltipExitAnimation ? animation.tooltip.exitDuration : 0
			)
	});

	useFocusTrap({ getContainer: () => bordaContainer?.getElements()?.root ?? null });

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

	const isAnimated = $derived(animation.isEnabled);

	const hasTooltipExitAnimation = $derived(
		isAnimated &&
			animation.tooltip.exit !== AnimationEffect.NONE &&
			animation.tooltip.exitDuration > 0
	);

	const rootClasses = $derived(['rb']);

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

	const hasGlide = $derived(animation.tooltip.transition === BordaTooltipTransition.GLIDE);

	const isShownOnScroll = $derived(
		animation.tooltip.appearance === BordaScrollAppearance.DURING_SCROLL
	);

	const isStepSettling = $derived(
		scroll.isScrolling || overlayTransition.isActive || isScrollPending
	);

	/** In fade mode, hide the tooltip while the step settles, then fade it in at the new position. */
	const isHidden = $derived(!hasGlide && isAnimated && isStepSettling && !isShownOnScroll);

	/**
	 * Value-deduped target: only changes when the target *element* changes, so
	 * the auto-scroll effect doesn't loop on every `displayed` reassignment.
	 */
	const scrollTarget = $derived(displayed.target);

	const size = $derived(displayed.config.size);

	const shape = $derived(displayed.config.shape);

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
			closeButton: components?.closeButton ?? null,
			tourSkip: components?.tourSkip ?? null
		};
	});

	/** Snapshots the live step/target/config into `displayed`, swapping the rendered content. */
	function swapDisplayed() {
		displayed = {
			step: controller.step,
			target: controller.currentTarget,
			currentStep: controller.currentStep,
			config
		};
	}

	/** Swap to the incoming step the moment the outgoing tooltip's fade-out settles. */
	function handleTooltipExitComplete() {
		if (isHidden) swapDisplayed();
	}

	$effect(() => {
		/** Skip auto-scroll to the step target while the widget is hidden. */
		if (config.visibility?.isHidden) return;

		/**
		 * The deduped settled target — `tick()` below flushes the tooltip's
		 * position effect so its rect is final before scrolling.
		 */
		const target = scrollTarget;

		let cancelled = false;

		/** Keep the tooltip hidden across the async gap until the scroll takes over. */
		isScrollPending = true;

		void (async () => {
			await tick();

			if (cancelled) return;

			const tooltipRect = bordaTour?.getComponents().tourTooltip?.getResolvedRect() ?? null;

			await scroll.scrollTo(target, tooltipRect);

			if (!cancelled) isScrollPending = false;
		})();

		/** A new step (or teardown) supersedes this scroll before it starts. */
		return () => {
			cancelled = true;
		};
	});

	$effect(() => {
		if (!isHidden || !hasTooltipExitAnimation) {
			swapDisplayed();

			return;
		}

		/**
		 * Fallback for when {@link handleTooltipExitComplete}'s `animationend` never
		 * fires; padded past `exitDuration` so it doesn't preempt the exit animation.
		 */
		const timeoutId = setTimeout(
			swapDisplayed,
			animation.tooltip.exitDuration + TOOLTIP_EXIT_FALLBACK_PADDING
		);

		return () => clearTimeout(timeoutId);
	});

	onMount(() => {
		mount();
	});

	onDestroy(() => {
		eventEmitter.emit(BordaEvent.ON_BORDA_DESTROY);
		eventEmitter.clear();
	});
</script>

<div class={rootClasses}>
	<BordaContainer bind:this={bordaContainer} {...containerProps}>
		{#if controller.currentTarget && controller.step}
			{#if tourOverlayProps !== false}
				<BordaTourOverlay
					bind:this={bordaTourOverlay}
					targetElement={controller.currentTarget}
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
					{tourTooltipAnimation}
					{size}
					{shape}
					{tourTooltipProps}
					{tourImageProps}
					{tourButtonsProps}
					{tourProgressProps}
					{closeButtonProps}
					{tourSkipProps}
					onNext={controller.next}
					onPrev={controller.prev}
					onFinish={controller.finish}
					onSkipChange={skip.set}
					onSkip={close}
					onExitComplete={handleTooltipExitComplete}
				/>
			{/if}
		{/if}
	</BordaContainer>
</div>
