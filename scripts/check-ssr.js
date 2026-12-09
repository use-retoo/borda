import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

function loadCjsBundle(relativePath) {
	const filePath = fileURLToPath(new URL(relativePath, import.meta.url));
	const source = readFileSync(filePath, 'utf-8');
	const module = { exports: {} };

	new Function('exports', 'module', source)(module.exports, module);

	return module.exports;
}

for (const entry of ['../dist/borda.es.js', '../dist/borda.min.es.js']) {
	const mod = await import(entry);

	assert.equal(typeof mod.useBorda, 'function', `${entry}: useBorda should be exported`);

	assert.equal(
		typeof mod.defineBordaElement,
		'function',
		`${entry}: defineBordaElement should be exported`
	);

	assert.equal(
		typeof mod.getBordaElement,
		'function',
		`${entry}: getBordaElement should be exported`
	);

	assert.equal(
		mod.getBordaElement(),
		undefined,
		`${entry}: getBordaElement should return undefined in SSR`
	);

	assert.doesNotThrow(
		() => mod.defineBordaElement(),
		`${entry}: defineBordaElement should not throw in SSR`
	);

	const borda = mod.useBorda();

	assert.throws(
		() => borda.mount({ steps: [] }),
		/browser environment/i,
		`${entry}: mount should throw BordaError in SSR`
	);
}

for (const entry of ['../dist/borda.cjs.js', '../dist/borda.min.cjs.js']) {
	const mod = loadCjsBundle(entry);

	assert.equal(typeof mod.useBorda, 'function', `${entry}: useBorda should be exported`);

	assert.doesNotThrow(
		() => mod.defineBordaElement(),
		`${entry}: defineBordaElement should not throw in SSR`
	);
}

console.log('SSR bundle check passed.');
