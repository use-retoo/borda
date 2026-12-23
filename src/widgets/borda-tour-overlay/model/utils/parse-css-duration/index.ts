/** Parses a CSS time value (`"350ms"`, `"0.35s"`) into milliseconds, or `null` if invalid. */
export function parseCssDuration(raw: string): number | null {
	const value = Number.parseFloat(raw);

	if (Number.isNaN(value)) return null;

	return raw.endsWith('ms') ? value : value * 1000;
}
