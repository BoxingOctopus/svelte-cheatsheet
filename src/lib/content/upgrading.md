---
title: Upgrading
eyebrow: Svelte 4 to 5, SvelteKit 2 to 3
description: What changed between Svelte 4 and 5 and between SvelteKit 2 and 3, side by side, with the commands that do most of the migration for you.
lede: Plenty of tutorials, and most AI answers, still use the old syntax. Look up what you found here to get what to write today.
layer: stack
---

## The Order to Do It In {Order}

Every command changes your files, and leaves a comment where it needs you to decide something.

```diagram
UpgradePath
```

### Run the Migrations

```bash
npx sv migrate svelte-5
npx sv migrate sveltekit-3

npx sv check
npm run build
```

SvelteKit 3 needs at least these versions:

| Package | At least |
| --- | --- |
| Node | 22.17 |
| Svelte | 5.57.1 |
| Vite | 8.0.12 |
| TypeScript | 6 |

## Svelte 4 to 5 {Svelte 5}

The old syntax still works in Svelte 5, one component at a time. A component switches to the new rules as soon as it uses a rune.

| Svelte 4 | Svelte 5 |
| --- | --- |
| `let count = 0` | `let count = $state(0)` |
| `$: doubled = count * 2` | `const doubled = $derived(count * 2)` |
| `$: console.log(count)` | `$effect(() => { console.log(count) })` |
| `export let name` | `let { name } = $props()` |
| `export let value` with `bind:value` | `let { value = $bindable() } = $props()` |
| `$$restProps` | `let { a, ...rest } = $props()` |
| `on:click={go}` | `onclick={go}` |
| `on:click\|preventDefault={go}` | Call `event.preventDefault()` in the function. |
| `createEventDispatcher()` | Take a function prop, such as `onsave`. |
| `<slot />` | `{@render children()}` |
| `<slot name="footer" />` | `{@render footer()}` |
| `<svelte:component this={Icon} />` | `<Icon />` |
| `new App({ target })` | `mount(App, { target })` |
| `beforeUpdate`, `afterUpdate` | `$effect.pre`, `$effect` |
| `class:active={on}` | `class={{ active: on }}`. The old form still works. |
| `use:tooltip={text}` | `{@attach tooltip(text)}`. The old form still works. |
| `writable(0)` in a `.ts` file | `$state` in a `.svelte.ts` file. Stores still work. |

### Before: Svelte 4 {wide}

```svelte Search.svelte
<script lang="ts">
	import { createEventDispatcher } from 'svelte';
	export let items: string[] = [];
	export let query = '';
	const dispatch = createEventDispatcher();
	$: shown = items.filter((item) => item.includes(query));
</script>

<input bind:value={query} />
{#each shown as item}
	<button on:click={() => dispatch('pick', item)}>
		<slot {item} />
	</button>
{/each}
```

### After: Svelte 5 {wide}

```svelte Search.svelte
<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		items = [],
		query = $bindable(''),
		onpick,
		row
	}: {
		items?: string[];
		query?: string;
		onpick: (item: string) => void;
		row: Snippet<[string]>;
	} = $props();

	const shown = $derived(items.filter((item) => item.includes(query)));
</script>

<input bind:value={query} />
{#each shown as item (item)}
	<button onclick={() => onpick(item)}>{@render row(item)}</button>
{/each}
```

> [!warn] Two habits to drop. Don't use `$effect` to keep one value in step with another: that is what `$derived` is for. And don't destructure `$state` objects, because the copies stop updating.

## SvelteKit 2 to 3 {SvelteKit 3}

Most of these are renames, and the migration command does nearly all of them.

| SvelteKit 2 | SvelteKit 3 |
| --- | --- |
| `svelte.config.js` | Options passed to `sveltekit()` in `vite.config.ts` |
| `$lib/thing` | `#lib/thing.ts`, set up in `package.json` |
| `src/params/integer.ts` | One `src/params.ts` with `defineParams` |
| `$env/static/private` | `$app/env/private`, declared in `src/env.ts` |
| `$env/static/public` | `$app/env/public`, declared in `src/env.ts` |
| `$app/environment` | `$app/env` |
| `$app/stores` | `$app/state` |
| `$page.url` | `page.url` |
| `$service-worker` | `$app/service-worker` and `$app/manifest` |

## SvelteKit 3 in Your Code {Functions}

| SvelteKit 2 | SvelteKit 3 |
| --- | --- |
| `use:enhance` | `{@attach enhance()}`, since 3.7 |
| `invalidateAll()` | `refreshAll()` |
| `pushState(url, state)` | `goto(url, { shallow: true, state })` |
| `replaceState(url, state)` | `goto(url, { shallow: true, replace: true, state })` |
| `goto(url, { noScroll: true, keepFocus: true })` | `goto(url, { reset: false })` |
| `goto(url, { replaceState: true })` | `goto(url, { replace: true })` |
| `` `${base}/blog` `` | `resolve('/blog')` |
| `` `${assets}/logo.svg` `` | `asset('logo.svg')` |
| `json(data)` | `Response.json(data)` |
| `text('ok')` | `new Response('ok')` |
| `data-sveltekit-noscroll` | `data-sveltekit-reset="false"` |
| `data-sveltekit-reload="off"` | `data-sveltekit-reload="false"` |
| `redirect(303, 'https://other.site')` | `redirect(303, 'https://other.site', { external: true })` |

## Changes That Don't Show Up as Errors {Behavior}

- Cookies default to `path: '/'`. You no longer have to pass it.
- An enhanced form that returns `fail(400)` now responds with a real 400, so your logs and monitoring will show it.
- An enhanced form that posts to another page now goes to that page. Call `update({ navigate: false })` to stay.
- Clicking a link to the page you're on refreshes its data.
- Any folder called `server` is private to the server, wherever it is, except in `src/routes`.

## Flowbite Svelte

These old names still work for now, and are marked deprecated in the package's types.

| Instead of | Write |
| --- | --- |
| `<Drawer bind:hidden>` | `<Drawer bind:open>` |
| `activateClickOutside={false}` | `outsideclose={false}` |
| `<Input onInput={…}>` | `<Input oninput={…}>` |
| `<Modal bodyClass="p-0">` | `<Modal classes={{ body: 'p-0' }}>` |
| `<NavUl activeClass="…">` | `<NavUl classes={{ active: '…' }}>` |
