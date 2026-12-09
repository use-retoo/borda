<script lang="ts">
	import { AnimationEffect, ComponentPlacement, ComponentSize } from '@/shared/enums';
	import { useAnimator } from '@/shared/lib/animator';
	import { useSwipeTouch } from '@/shared/lib/swipe-touch';
	import { formatComponentStyles } from '@/shared/utils';

	import { useTooltipArrow, useTooltipGlide, useTooltipPosition } from '../model';

	import type {
		BordaTourTooltipElements,
		BordaTourTooltipEvents,
		BordaTourTooltipProps,
		BordaTourTooltipResolvedRect,
		BordaTourTooltipSnippets
	} from '../model';

	let {
		id,
		title = '',
		description = '',
		size = ComponentSize.MD,
		placement = ComponentPlacement.BOTTOM_START,
		targetElement = null,
		arrow,
		aria,
		offset = 12,
		margin = 8,
		padding = 12,
		autoPlacement = true,
		customClasses,
		customStyles,
		customHtml,
		isHidden = false,
		hasGlide = false,
		animation = false,
		hasSwipeControl = true,
		image,
		close,
		skip,
		progress,
		footer,
		onExitComplete,
		onSwipeNext,
		onSwipePrev
	}: Partial<BordaTourTooltipProps & BordaTourTooltipEvents & BordaTourTooltipSnippets> = $props();

	let rootElement: HTMLDivElement | null = $state(null);

	const tooltipPosition = useTooltipPosition({
		getTargetElement: () => targetElement,
		getTooltipElement: () => rootElement,
		getPlacement: () => placement,
		getOffset: () => offset,
		getMargin: () => margin,
		getPadding: () => padding,
		getArrow: () => arrow,
		getAutoPlacement: () => autoPlacement,
		getIsHidden: () => isHidden
	});

	const tooltipArrow = useTooltipArrow({
		getArrow: () => arrow,
		getPlacement: () => tooltipPosition.effectivePlacement
	});

	const tooltipGlide = useTooltipGlide({
		getIsEnabled: () => hasGlide,
		getCssPosition: () => tooltipPosition.cssPosition
	});

	useSwipeTouch({
		getContainer: () => rootElement,
		getIsEnabled: () => hasSwipeControl,
		onSwipeLeft: () => onSwipeNext?.(),
		onSwipeRight: () => onSwipePrev?.()
	});

	const animator = useAnimator({
		getIsAnimated: () => isAnimated,
		getIsEnterAnimated: () => hasEnterAnimation,
		getIsExitAnimated: () => hasExitAnimation,
		getIsHidden: () => isHidden,
		classNames: {
			hidden: 'rb-tour-tooltip--hidden',
			in: 'rb-tour-tooltip--anim-in',
			out: 'rb-tour-tooltip--anim-out'
		}
	});

	const isAnimated = $derived(animation !== false);

	const hasEnterAnimation = $derived(
		animation !== false && animation.enter !== AnimationEffect.NONE && animation.enterDuration > 0
	);

	const hasExitAnimation = $derived(
		animation !== false && animation.exit !== AnimationEffect.NONE && animation.exitDuration > 0
	);

	const activeAnimation = $derived.by(() => {
		if (!animation) {
			return {
				duration: undefined,
				easing: undefined,
				className: null
			};
		}

		const effect = animator.hasHiddenAnimation ? animation.exit : animation.enter;
		const duration = animator.hasHiddenAnimation ? animation.exitDuration : animation.enterDuration;

		return {
			duration: `${duration}ms`,
			easing: animation.easing,
			className: getAnimationClassName(effect)
		};
	});

	const rootClasses = $derived([
		'rb-tour-tooltip',
		`rb-tour-tooltip--${size}`,
		tooltipGlide.isActive && 'rb-tour-tooltip--glide',
		animator.classes,
		activeAnimation.className,
		customClasses?.root
	]);

	const rootStyles = $derived(formatComponentStyles(customStyles?.root));

	const headerClasses = $derived(['rb-tour-tooltip__header', customClasses?.header]);

	const headerStyles = $derived(formatComponentStyles(customStyles?.header));

	const titleClasses = $derived(['rb-tour-tooltip__title', customClasses?.title]);

	const titleStyles = $derived(formatComponentStyles(customStyles?.title));

	const descriptionClasses = $derived(['rb-tour-tooltip__description', customClasses?.description]);

	const descriptionStyles = $derived(formatComponentStyles(customStyles?.description));

	/** Resolves the modifier class for a tooltip animation effect, omitting it for `none`. */
	function getAnimationClassName(effect: AnimationEffect): string | null {
		if (effect === AnimationEffect.NONE) return null;

		return `rb-tour-tooltip--anim-${effect}`;
	}

	/** Fires `onExitComplete` once the fade/scale/slide-out animation has fully settled to hidden. */
	function handleAnimationEnd(event: AnimationEvent) {
		if (event.target !== rootElement) return;

		if (animator.hasHiddenAnimation && event.animationName.endsWith('-out')) {
			onExitComplete?.();
		}
	}

	export function getElements(): BordaTourTooltipElements {
		return {
			root: rootElement
		};
	}

	export function getResolvedRect(): BordaTourTooltipResolvedRect | null {
		if (!rootElement) return null;

		/** `tooltipPosition.top/left` are document coords when absolute, viewport coords when fixed. */
		const scrollX = tooltipPosition.cssPosition === 'absolute' ? window.scrollX : 0;
		const scrollY = tooltipPosition.cssPosition === 'absolute' ? window.scrollY : 0;

		return {
			top: tooltipPosition.top - scrollY,
			left: tooltipPosition.left - scrollX,
			width: rootElement.offsetWidth,
			height: rootElement.offsetHeight
		};
	}
</script>

<div
	{id}
	bind:this={rootElement}
	class={rootClasses}
	style={rootStyles}
	onanimationend={handleAnimationEnd}
	style:position={tooltipPosition.cssPosition}
	style:top="{tooltipPosition.top}px"
	style:left="{tooltipPosition.left}px"
	style:--rb-tour-tooltip-animation-duration={activeAnimation.duration}
	style:--rb-tour-tooltip-animation-easing={activeAnimation.easing}
	aria-label={aria?.ariaLabel}
	aria-labelledby={aria?.ariaLabelledby}
	aria-describedby={aria?.ariaDescribedby}
	aria-disabled={aria?.ariaDisabled}
	aria-expanded={aria?.ariaExpanded}
	aria-controls={aria?.ariaControls}
	aria-haspopup={aria?.ariaHaspopup}
	aria-pressed={aria?.ariaPressed}
>
	{#if tooltipArrow.classes}
		<div
			class={tooltipArrow.classes}
			style:--rb-tour-tooltip-arrow-offset="{tooltipPosition.arrowOffset}px"
		></div>
	{/if}

	{#if image}
		{@render image()}
	{/if}

	{#if title || customHtml?.title || close}
		<div class={headerClasses} style={headerStyles}>
			{#if customHtml?.title}
				<!-- eslint-disable-next-line svelte/no-at-html-tags -->
				{@html customHtml.title}
			{:else if title}
				<p class={titleClasses} style={titleStyles}>
					{title}
				</p>
			{/if}

			{#if close}
				{@render close()}
			{/if}
		</div>
	{/if}

	{#if customHtml?.description}
		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		{@html customHtml.description}
	{:else if description}
		<p class={descriptionClasses} style={descriptionStyles}>
			{description}
		</p>
	{/if}

	{#if skip}
		{@render skip()}
	{/if}

	{#if progress}
		{@render progress()}
	{/if}

	{#if footer}
		{@render footer()}
	{/if}
</div>
