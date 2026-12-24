---
title: Svelte
eyebrow: Svelte 5.63, runes mode
description: Svelte 5 cheat sheet: runes, snippets, bindings, attachments, transitions, context and async components, with diagrams and copyable samples.
lede: A compiler that turns components into small, direct DOM updates. You write HTML with a script and a style block, mark what changes with runes, and Svelte works out the rest.
layer: svelte
---

## How Svelte Works {Basics}

Everything in a component lives in one `.svelte` file. The compiler reads it once, at build time, and writes plain JavaScript that updates exactly the DOM nodes that depend on each piece of state. There is no virtual DOM to compare.

```diagram
CompilePipeline
```

### A Whole Component

```svelte Counter.svelte
<script lang="ts">
	let { label = 'Clicks' }: { label?: string } = $props();

	let count = $state(0);
	const doubled = $derived(count * 2);
</script>

<button onclick={() => count++}>
	{label}: {count}
</button>
<p>Doubled: {doubled}</p>

<style>
	/* Only affects this component */
	button { font-weight: 600; }
</style>
```

### Start a Project

`sv create` asks about TypeScript, Tailwind, tests and linting. Pick the minimal template for a clean start.

```bash
npx sv create my-app
cd my-app
npm run dev -- --open
```

### Mount Without a Framework

Outside SvelteKit you attach the root component yourself.

```ts main.ts
import { mount, unmount } from 'svelte';
import App from './App.svelte';

const app = mount(App, {
	target: document.getElementById('app')!,
	props: { name: 'world' }
});

// later
unmount(app, { outro: true });
```

## Runes

Runes are compiler keywords that start with `$`. You don't import them. They work in `.svelte` files and in `.svelte.js` or `.svelte.ts` modules.

| Rune | What it does | Added in |
| --- | --- | --- |
| `$state(value)` | Reactive value. Plain objects and arrays become deeply reactive. | 5.0 |
| `$state.raw(value)` | Reactive only when reassigned. Cheaper for big data you never mutate. | 5.0 |
| `$state.deep(value)` | Deep reactivity in any expression, such as a `return`. | 5.63 |
| `$state.snapshot(proxy)` | Plain copy of a state proxy, for libraries and `structuredClone`. | 5.0 |
| `$state.eager(value)` | Show a change now, even while an `await` holds other updates back. | 5.41 |
| `$derived(expression)` | Value computed from other state. Lazy and cached. | 5.0 |
| `$derived.by(() => {})` | The same, when you need a function body. | 5.0 |
| `$derived.deep(expression)` | Derived objects and arrays that are deeply reactive. | 5.63 |
| `$effect(() => {})` | Side effect that runs in the browser after the DOM updates. | 5.0 |
| `$effect.pre(() => {})` | Side effect that runs before the DOM updates. | 5.0 |
| `$effect.pending()` | How many promises are pending in this boundary. | 5.36 |
| `$effect.root(() => {})` | Effect scope you clean up by hand. | 5.0 |
| `$props()` | The component's inputs. | 5.0 |
| `$props.id()` | Unique ID that matches between server and browser. | 5.20 |
| `$bindable(fallback)` | Lets a parent use `bind:` on this prop. | 5.0 |
| `$inspect(value)` | Logs on every change. Removed from production builds. | 5.0 |
| `$inspect.trace()` | Logs what made an effect or derived re-run. | 5.14 |
| `$host()` | The host element, inside a custom element. | 5.0 |

```diagram
RuneChooser
```

### $state

Read it and assign it like any variable. Pushing to an array or setting a property counts as a change.

```svelte Todos.svelte
<script lang="ts">
	let text = $state('');
	let todos = $state([{ text: 'Learn runes', done: false }]);

	function add() {
		todos.push({ text, done: false });
		text = '';
	}
</script>

<input bind:value={text} />
<button onclick={add}>Add</button>

{#each todos as todo}
	<label>
		<input type="checkbox" bind:checked={todo.done} />
		{todo.text}
	</label>
{/each}
```

### $state.raw

Mutating raw state does nothing. Replace the whole value instead.

```ts
let rows = $state.raw<Row[]>([]);

rows.push(row);         // no update
rows = [...rows, row];  // updates
```

### $derived

It recalculates when something it read has changed. You can also assign to it for optimistic UI. The next change to its source wins.

```svelte Like.svelte
<script lang="ts">
	let { post, like } = $props();

	let likes = $derived(post.likes);
	const label = $derived(likes === 1 ? 'like' : 'likes');

	async function onclick() {
		likes += 1; // show it now
		try {
			await like();
		} catch {
			likes -= 1; // roll back
		}
	}
</script>

<button {onclick}>{likes} {label}</button>
```

### $derived.by

```ts
const total = $derived.by(() => {
	let sum = 0;
	for (const item of cart) {
		sum += item.price * item.quantity;
	}
	return sum;
});
```

### $effect

For talking to things outside Svelte: a canvas, a timer, a third-party widget. Return a function to clean up.

```svelte Clock.svelte
<script lang="ts">
	let now = $state(new Date());
	let delay = $state(1000);

	$effect(() => {
		// Restarts whenever `delay` changes
		const id = setInterval(() => (now = new Date()), delay);
		return () => clearInterval(id);
	});
</script>

<time>{now.toLocaleTimeString()}</time>
```

### Debug with $inspect

```ts
$inspect(count, user);

$inspect(count).with((type, value) => {
	if (type === 'update') console.trace(value);
});

$effect(() => {
	$inspect.trace('save'); // must be the first line
	save(draft);
});
```

> [!warn] Don't copy state around with `$effect`. If one value depends on another, use `$derived`. Setting state inside an effect is the usual cause of update loops.

## Reactivity in Motion {Reactivity}

When state changes, Svelte marks everything that depends on it as dirty (the push). Derived values recalculate only when something reads them (the pull), and if the result is the same, nothing below them runs. Change a value and watch what re-runs.

```diagram
ReactivityGraph
```

## Template Syntax {Templates}

| Syntax | What it does |
| --- | --- |
| `{expression}` | Insert a value as text. It is escaped for you. |
| `{@html markup}` | Insert raw HTML. Only for markup you trust. |
| `{#if a}…{:else if b}…{:else}…{/if}` | Conditional markup. |
| `{#each items as item, i (item.id)}…{:else}…{/each}` | List with an index, a key and an empty state. |
| `{#key value}…{/key}` | Destroy and recreate the contents when `value` changes. |
| `{#await promise}…{:then value}…{:catch error}…{/await}` | Markup for each state of a promise. |
| `{#snippet name(args)}…{/snippet}` | Reusable piece of markup. |
| `{@render name(args)}` | Render a snippet. |
| `{const area = w * h}` | Local constant inside markup (5.56). |
| `{let open = $state(false)}` | Local state inside markup (5.56). |
| `{@attach fn}` | Run a function when the element mounts (5.29). |
| `{...props}` | Spread attributes or props. |
| `{name}` | As an attribute: short for `name={name}`. |

### Lists Need Keys

The key lets Svelte move existing elements instead of rewriting them. Use an ID, never the index.

```svelte
{#each users as user, i (user.id)}
	<li>{i + 1}. {user.name}</li>
{:else}
	<li>No users yet.</li>
{/each}

<!-- Just repeat something -->
{#each { length: 3 }, i}
	<span>{i}</span>
{/each}
```

### Declare Values Where You Use Them

Declaration tags replace `{@const}`. They can hold runes, so a row can own its own state.

```svelte
{#each products as product (product.id)}
	{const total = product.price * product.quantity}
	{let open = $state(false)}

	<button onclick={() => (open = !open)}>
		{product.name}: ${total}
	</button>
	{#if open}<p>{product.details}</p>{/if}
{/each}
```

### Promises in Markup

```svelte
{#await loadUser(id)}
	<p>Loading…</p>
{:then user}
	<h2>{user.name}</h2>
{:catch error}
	<p>Couldn't load the user: {error.message}</p>
{/await}
```

### Restart on Change

```svelte
<script lang="ts">
	import { fly } from 'svelte/transition';
	let { score } = $props();
</script>

{#key score}
	<strong in:fly={{ y: -12 }}>{score}</strong>
{/key}
```

## Components, Props and Snippets {Components}

Data goes down as props. Changes come back up through callback props. Reach for `bind:` when parent and child really do share a value, and for context when many levels need the same thing.

```diagram
DataFlow
```

### Props

```svelte Button.svelte
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';

	interface Props extends HTMLButtonAttributes {
		variant?: 'solid' | 'ghost';
		children: Snippet;
	}

	let {
		variant = 'solid',
		class: className,
		children,
		...rest
	}: Props = $props();
</script>

<button class={['btn', variant, className]} {...rest}>
	{@render children()}
</button>
```

### Callback Props

Components don't dispatch events. The parent passes a function.

```svelte Rating.svelte
<script lang="ts">
	interface Props {
		value: number;
		onrate: (stars: number) => void;
	}
	let { value, onrate }: Props = $props();
</script>

{#each [1, 2, 3, 4, 5] as stars}
	<button
		aria-label="{stars} stars"
		aria-pressed={stars === value}
		onclick={() => onrate(stars)}
	>★</button>
{/each}
```

```svelte App.svelte
<Rating {value} onrate={(stars) => (value = stars)} />
```

### $bindable

```svelte SearchBox.svelte
<script lang="ts">
	let { value = $bindable(''), ...rest } = $props();
</script>

<input type="search" bind:value {...rest} />
```

```svelte App.svelte
<script lang="ts">
	import SearchBox from './SearchBox.svelte';
	let query = $state('');
</script>

<SearchBox bind:value={query} placeholder="Search" />
<p>You typed: {query}</p>
```

### Snippets as Props

Markup inside the component's tags becomes `children`. Named snippets become props with the same name. Snippets can take arguments.

```svelte List.svelte
<script lang="ts" generics="T">
	import type { Snippet } from 'svelte';

	interface Props {
		items: T[];
		row: Snippet<[item: T, index: number]>;
		empty?: Snippet;
	}
	let { items, row, empty }: Props = $props();
</script>

<ul>
	{#each items as item, i}
		<li>{@render row(item, i)}</li>
	{:else}
		{@render empty?.()}
	{/each}
</ul>
```

```svelte App.svelte
<List items={users}>
	{#snippet row(user, i)}
		{i + 1}. <strong>{user.name}</strong>
	{/snippet}
	{#snippet empty()}Nobody here.{/snippet}
</List>
```

### Dynamic Components

A component held in a variable works as a tag, as long as the name is capitalized or has a dot.

```svelte
<script lang="ts">
	import Circle from './Circle.svelte';
	import Square from './Square.svelte';

	let { shape } = $props();
	const Shape = $derived(shape === 'circle' ? Circle : Square);
</script>

<Shape size={40} />
```

## Events and Bindings {Events}

Event handlers are ordinary attributes that start with `on`. There are no modifiers, so call `event.preventDefault()` yourself.

### Handlers

```svelte
<script lang="ts">
	let query = $state('');

	function onsubmit(event: SubmitEvent) {
		event.preventDefault();
		search(query);
	}
</script>

<form {onsubmit}>
	<input bind:value={query} />
	<button>Search</button>
</form>

<!-- Capture phase -->
<div onclickcapture={log}>…</div>

<svelte:window onkeydown={(e) => e.key === 'Escape' && close()} />
```

### Transform While Binding

Give `bind:` a getter and a setter to clean up or validate the value.

```svelte
<input
	bind:value={() => code, (v) => (code = v.toUpperCase())}
/>
```

| Binding | Works on |
| --- | --- |
| `bind:value` | Inputs, `<textarea>`, `<select>`. Number and range inputs give you a number. |
| `bind:checked` | Checkboxes. |
| `bind:group={picked}` | Radio buttons (one value) or checkboxes (an array). |
| `bind:files` | File inputs. You get a `FileList`. |
| `bind:open` | `<details>` |
| `bind:this={element}` | Any element or component. Gives you a reference. |
| `bind:clientWidth` | Any visible element. Read-only, and updates on resize. |
| `bind:innerWidth` | `<svelte:window>`, along with `scrollY`, `online` and others. |
| `bind:currentTime` | `<audio>` and `<video>`, along with `paused`, `volume` and `duration`. |

## Styles and Motion {Styles}

### Classes and Style Props

`class` accepts strings, arrays and objects. `style:` sets one property, including CSS variables.

```svelte
<script lang="ts">
	let { active = false, progress = 0 } = $props();
</script>

<div
	class={['card', { active, idle: !active }]}
	style:--progress="{progress}%"
>…</div>

<style>
	.card::after { width: var(--progress); }
	.active { outline: 2px solid; }
</style>
```

### Reaching Outside the Scope

Styles are scoped to the component. Use `:global` for markup you don't control.

```svelte
<div class="prose">{@html article}</div>

<style>
	.prose :global(h2) { margin-top: 2em; }

	.prose :global {
		a { text-decoration: underline; }
		img { max-width: 100%; }
	}
</style>
```

### Transitions

```svelte
<script lang="ts">
	import { fade, fly } from 'svelte/transition';
	import { flip } from 'svelte/animate';
	import { cubicOut } from 'svelte/easing';
	let open = $state(false);
</script>

{#if open}
	<aside
		in:fly={{ x: 200, duration: 300, easing: cubicOut }}
		out:fade
	>…</aside>
{/if}

<!-- Slide list items to their new places -->
{#each items as item (item.id)}
	<li animate:flip={{ duration: 200 }}>{item.name}</li>
{/each}
```

### Animated Values

`Tween` follows a target over time. `Spring` gives it weight. Check `prefersReducedMotion` for people who turn animation off.

```svelte
<script lang="ts">
	import { Tween, prefersReducedMotion } from 'svelte/motion';
	import { cubicOut } from 'svelte/easing';

	const progress = new Tween(0, {
		duration: prefersReducedMotion.current ? 0 : 400,
		easing: cubicOut
	});
</script>

<progress value={progress.current}></progress>
<button onclick={() => (progress.target = 1)}>Finish</button>
```

| Transition | Options besides `delay`, `duration` and `easing` |
| --- | --- |
| `fade` | None. |
| `fly` | `x`, `y`, `opacity` |
| `slide` | `axis` (`'x'` or `'y'`) |
| `scale` | `start`, `opacity` |
| `blur` | `amount`, `opacity` |
| `draw` | `speed`. For SVG paths. |
| `crossfade` | Returns a `[send, receive]` pair that moves an element between two places. |

## Attachments

An attachment is a function that gets the element when it mounts. It runs inside an effect, so it re-runs when state it reads changes. Attachments replace `use:` actions, and they work on components that spread their props.

### Use a Library on an Element

```svelte Tooltip.svelte
<script lang="ts">
	import tippy from 'tippy.js';
	import type { Attachment } from 'svelte/attachments';

	let content = $state('Hello!');

	function tooltip(content: string): Attachment {
		return (element) => {
			const instance = tippy(element, { content });
			return () => instance.destroy();
		};
	}
</script>

<input bind:value={content} />
<button {@attach tooltip(content)}>Hover me</button>
```

### Inline, with a Nested Effect

The outer function runs once. Only the inner effect repeats when `color` changes.

```svelte
<canvas
	width={64}
	height={64}
	{@attach (canvas) => {
		const context = canvas.getContext('2d');
		$effect(() => {
			context.fillStyle = color;
			context.fillRect(0, 0, 64, 64);
		});
	}}
></canvas>
```

## Sharing State {Sharing}

### A Class with State Fields

The tidiest way to keep state and its logic together. Arrow functions keep `this` right when you pass a method as a handler.

```ts cart.svelte.ts
export class Cart {
	items = $state<{ name: string; price: number }[]>([]);
	total = $derived(
		this.items.reduce((sum, item) => sum + item.price, 0)
	);

	add = (name: string, price: number) => {
		this.items.push({ name, price });
	};
	clear = () => {
		this.items = [];
	};
}
```

### Context

Typed, and separate for every user when you render on the server.

```ts cart-context.ts
import { createContext } from 'svelte';
import type { Cart } from './cart.svelte.ts';

export const [getCart, setCart] = createContext<Cart>();
```

```svelte +layout.svelte
<script lang="ts">
	import { Cart } from './cart.svelte.ts';
	import { setCart } from './cart-context.ts';

	let { children } = $props();
	setCart(new Cart());
</script>

{@render children()}
```

```svelte CartButton.svelte
<script lang="ts">
	import { getCart } from './cart-context.ts';
	const cart = getCart();
</script>

<button onclick={cart.clear}>Empty (${cart.total})</button>
```

### Exporting State from a Module

You can export an object and mutate it. You can't export a `$state` variable that gets reassigned.

```ts settings.svelte.ts
export const settings = $state({ volume: 0.5 });

let count = $state(0);
export const getCount = () => count;
export const increment = () => (count += 1);
```

### Reactive Built-ins

`$state` doesn't proxy `Map`, `Set`, `Date` or `URL`. Import the reactive versions.

```ts
import { SvelteMap, SvelteSet } from 'svelte/reactivity';
import { MediaQuery } from 'svelte/reactivity';
import { innerWidth } from 'svelte/reactivity/window';

const selected = new SvelteSet<string>();
const scores = new SvelteMap<string, number>();
const large = new MediaQuery('min-width: 800px');

const columns = $derived(large.current ? 3 : 1);
```

> [!warn] State in a shared module is one value for the whole server. If you render on the server, anything that belongs to one user goes in context, not in a module.

## Async and Errors {Async}

`await` works at the top level of the script, inside `$derived`, and in markup. It is still behind the `experimental.async` compiler option.

### Turn It On

```ts vite.config.ts
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: { experimental: { async: true } }
		})
	]
});
```

### Await with a Boundary

`pending` shows only for the first load. After that the old content stays until the new data is ready, and `$effect.pending()` tells you something is on its way.

```svelte
<script lang="ts">
	let id = $state(1);
</script>

<svelte:boundary onerror={(error) => report(error)}>
	{const user = $derived(await getUser(id))}

	<h2 class={{ stale: $effect.pending() }}>{user.name}</h2>
	<button onclick={() => id++}>Next</button>

	{#snippet pending()}
		<p>Loading…</p>
	{/snippet}

	{#snippet failed(error, reset)}
		<p>That didn't work.</p>
		<button onclick={reset}>Try again</button>
	{/snippet}
</svelte:boundary>
```

> Boundaries catch errors from rendering and effects. They don't catch errors in event handlers or in a `setTimeout`, so handle those yourself.

## Special Elements and Lifecycle {Special}

| Element | What it's for |
| --- | --- |
| `<svelte:window>` | Listeners and bindings on `window`. |
| `<svelte:document>` | Listeners and bindings on `document`. |
| `<svelte:body>` | Listeners on `<body>`. |
| `<svelte:head>` | Put a title, meta tags or links in `<head>`. |
| `<svelte:element this={tag}>` | Choose the tag name at run time. |
| `<svelte:boundary>` | Pending and error UI for part of a page. |
| `<svelte:options>` | Per-component compiler options, such as `customElement`. |

| Function | What it does |
| --- | --- |
| `onMount(fn)` | Runs once in the browser after the component mounts. Return a cleanup function. |
| `onDestroy(fn)` | Runs before unmount. The only one that also runs on the server. |
| `tick()` | Promise that resolves once pending state changes reach the DOM. |
| `settled()` | Like `tick()`, but also waits for async work. |
| `untrack(fn)` | Read state without depending on it. |
| `flushSync(fn)` | Apply changes to the DOM right now. |

### Run Code Once per Module

`<script module>` runs once, when the file is first imported, instead of once per instance. It can export things.

```svelte Player.svelte
<script module lang="ts">
	let current: HTMLAudioElement | undefined;

	export function stopAll() {
		current?.pause();
	}
</script>

<script lang="ts">
	let { src } = $props();
	let audio = $state<HTMLAudioElement>();

	function onplay() {
		if (current !== audio) current?.pause();
		current = audio;
	}
</script>

<audio bind:this={audio} {src} {onplay} controls></audio>
```

### Accessible IDs

```svelte Field.svelte
<script lang="ts">
	let { label, value = $bindable('') } = $props();
	const id = $props.id();
</script>

<label for={id}>{label}</label>
<input {id} bind:value />
```
