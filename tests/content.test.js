// Checks the samples in src/lib/content: they have to compile, and every diagram and demo has to exist.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { test } from 'node:test';
import { marked } from 'marked';
import { compile, compileModule } from 'svelte/compiler';

const dir = new URL('../src/lib/', import.meta.url);
const pages = readdirSync(new URL('content/', dir)).filter((file) => file.endsWith('.md'));

/** Samples that show old syntax on purpose. */
const legacy = (heading) => /svelte 4/i.test(heading);

for (const page of pages) {
	const markdown = readFileSync(new URL(`content/${page}`, dir), 'utf8').replace(/^---[\s\S]*?\n---\n/, '');
	let heading = '';
	let wide = false;

	for (const token of marked.lexer(markdown)) {
		if (token.type === 'heading') {
			heading = token.text;
			wide = /\{wide\}$/.test(token.text);
			continue;
		}
		if (token.type !== 'code') continue;

		const [lang, file = ''] = (token.lang ?? '').split(/\s+/);
		const code = token.text;
		// Tests run after this loop, so keep this sample's own values.
		const runes = legacy(heading) ? false : undefined;
		const limit = wide ? 100 : 72;

		test(`${page}: ${heading} (${file || lang})`, () => {
			if (lang === 'diagram' || lang === 'demo') {
				assert.ok(existsSync(new URL(`${lang}s/${code.trim()}.svelte`, dir)), `no ${lang} called ${code}`);
				return;
			}
			if (lang === 'svelte') {
				compile(code, { runes, experimental: { async: true }, filename: 'Sample.svelte' });
			} else if (lang === 'ts') {
				const js = stripTypeScriptTypes(code);
				if (/\.svelte\.ts$/.test(file)) compileModule(js, { filename: 'sample.svelte.js' });
			} else if (lang === 'json') {
				JSON.parse(code);
			}
			for (const line of code.split('\n')) {
				const width = line.replaceAll('\t', '  ').length;
				assert.ok(width <= limit, `line is ${width} characters wide, limit ${limit}: ${line}`);
			}
		});
	}
}
