/** CSS selector matching natively focusable / tabbable elements. */
export const FOCUSABLE_SELECTOR = [
	'a[href]',
	'button',
	'input',
	'select',
	'textarea',
	'[tabindex]'
].join(',');
