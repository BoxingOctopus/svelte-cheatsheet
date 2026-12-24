import { highlight } from '#lib/server/highlight.ts';
import type { Layer } from '#lib/site.ts';

// One small page, with each line marked by the part of the stack it comes from.
const sample: [Exclude<Layer, 'stack'> | '', string][] = [
	['', '<script lang="ts">'],
	['flowbite', "\timport { Button, Input } from 'flowbite-svelte';"],
	['kit', "\timport { enhance } from '$app/forms';"],
	['', ''],
	['kit', '\tlet { data } = $props();'],
	['svelte', "\tlet search = $state('');"],
	['svelte', '\tconst shown = $derived('],
	['svelte', '\t\tdata.todos.filter((todo) => todo.text.includes(search))'],
	['svelte', '\t);'],
	['', '</script>'],
	['', ''],
	['flowbite', '<Input bind:value={search} placeholder="Filter" />'],
	['', ''],
	['svelte', '{#each shown as todo (todo.id)}'],
	['kit', '\t<form method="POST" action="?/finish" {@attach enhance()}>'],
	['kit', '\t\t<input type="hidden" name="id" value={todo.id} />'],
	['svelte', '\t\t{todo.text}'],
	['flowbite', '\t\t<Button type="submit" size="xs">Done</Button>'],
	['kit', '\t</form>'],
	['svelte', '{/each}']
];

const setup = `npx sv create my-app
cd my-app
npx sv add tailwindcss
npm i -D flowbite-svelte flowbite flowbite-svelte-icons
npm run dev -- --open`;

const css = `@import 'tailwindcss';
@plugin 'flowbite/plugin';
@custom-variant dark (&:where(.dark, .dark *));
@source '../node_modules/flowbite-svelte/dist';`;

export function load() {
	const html = highlight(sample.map(([, code]) => code).join('\n'), 'svelte').split('\n');
	return {
		lines: sample.map(([layer], i) => ({ layer, html: html[i] })),
		setup: { code: setup, html: highlight(setup, 'bash') },
		css: { code: css, html: highlight(css, 'css') }
	};
}
