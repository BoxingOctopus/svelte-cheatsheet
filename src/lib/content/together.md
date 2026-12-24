---
title: Put It Together
eyebrow: Svelte, SvelteKit and Flowbite in one app
description: One small app built with Svelte, SvelteKit and Flowbite Svelte: hooks, load, form actions, a modal form, toasts, paging and a deploy checklist.
lede: One small feature, start to finish: a list of guests you can add to and remove from. SvelteKit moves the data, Svelte keeps the page up to date, and Flowbite draws the controls.
layer: stack
---

## The Round Trip {Round Trip}

Every feature in the stack goes around this loop. Data comes down from `load`, the user changes something, and the change goes back up through an action.

```diagram
AppLoop
```

| Question | Answer |
| --- | --- |
| Where does saved data live? | In the database, read by a server `load`. |
| Where does the current filter or page number live? | In the URL, so it survives a reload and can be shared. |
| Where does "is the modal open" live? | In `$state`, in the component. |
| Where does the logged-in user live? | In `event.locals`, set by `handle`, and passed down by the root layout's `load`. |
| Where does something calculated live? | Nowhere. Use `$derived`. |

## A Guest List {Example}

These files make a working page. Swap the in-memory list for your database.

### 1. The Data

```ts src/lib/server/guests.ts
export type Guest = { id: string; name: string; plusOne: boolean };

// Stand-in for a database table
const guests = new Map<string, Guest>();

export async function list(search = '') {
	const text = search.toLowerCase();
	return [...guests.values()].filter((guest) =>
		guest.name.toLowerCase().includes(text)
	);
}

export async function add(name: string, plusOne: boolean) {
	const id = crypto.randomUUID();
	guests.set(id, { id, name, plusOne });
}

export async function remove(id: string) {
	guests.delete(id);
}
```

### 2. Load and Actions

```ts src/routes/guests/+page.server.ts
import { fail } from '@sveltejs/kit';
import * as guests from '#lib/server/guests.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
	const search = url.searchParams.get('q') ?? '';
	return { search, guests: await guests.list(search) };
};

export const actions = {
	add: async ({ request }) => {
		const data = await request.formData();
		const name = String(data.get('name') ?? '').trim();
		if (!name) return fail(400, { error: 'Add a name.' });

		await guests.add(name, data.has('plusOne'));
		return { message: `${name} is on the list.` };
	},
	remove: async ({ request }) => {
		const data = await request.formData();
		await guests.remove(String(data.get('id')));
		return { message: 'Guest removed.' };
	}
} satisfies Actions;
```

### 3. The Page {wide}

The table comes from `data`. After an action, `enhance` runs `load` again, so the table is never out of step with the server.

```svelte src/routes/guests/+page.svelte
<script lang="ts">
	import {
		Badge, Button, Table, TableBody, TableBodyCell,
		TableBodyRow, TableHead, TableHeadCell
	} from 'flowbite-svelte';
	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';
	import AddGuest from './AddGuest.svelte';
	import SearchBox from './SearchBox.svelte';

	let { data, form }: PageProps = $props();
	const seats = $derived(
		data.guests.reduce((sum, guest) => sum + (guest.plusOne ? 2 : 1), 0)
	);
</script>

<svelte:head><title>Guests</title></svelte:head>

<header class="mb-4 flex items-center gap-4">
	<h1 class="text-2xl font-semibold">Guests ({seats} seats)</h1>
	<SearchBox value={data.search} />
	<AddGuest error={form?.error} />
</header>

<Table hoverable>
	<TableHead>
		<TableHeadCell>Name</TableHeadCell>
		<TableHeadCell>Plus one</TableHeadCell>
		<TableHeadCell><span class="sr-only">Remove</span></TableHeadCell>
	</TableHead>
	<TableBody>
		{#each data.guests as guest (guest.id)}
			<TableBodyRow>
				<TableBodyCell>{guest.name}</TableBodyCell>
				<TableBodyCell>
					{#if guest.plusOne}<Badge color="green">Yes</Badge>{/if}
				</TableBodyCell>
				<TableBodyCell>
					<form method="POST" action="?/remove" {@attach enhance()}>
						<input type="hidden" name="id" value={guest.id} />
						<Button type="submit" size="xs" color="alternative">Remove</Button>
					</form>
				</TableBodyCell>
			</TableBodyRow>
		{/each}
	</TableBody>
</Table>
```

### 4. A Form in a Modal

The modal closes only when the action succeeds. On a validation error it stays open and shows the message.

```svelte src/routes/guests/AddGuest.svelte
<script lang="ts">
	import {
		Button, Checkbox, Helper, Input, Label, Modal
	} from 'flowbite-svelte';
	import { enhance } from '$app/forms';

	let { error }: { error?: string } = $props();
	let open = $state(false);
	let saving = $state(false);
</script>

<Button onclick={() => (open = true)}>Add guest</Button>

<Modal bind:open title="Add a guest" size="xs">
	<form
		method="POST"
		action="?/add"
		class="grid gap-4"
		{@attach enhance(() => {
			saving = true;
			return async ({ result, update }) => {
				await update();
				saving = false;
				if (result.type === 'success') open = false;
			};
		})}
	>
		<div>
			<Label for="name" class="mb-2">Name</Label>
			<Input id="name" name="name" color={error ? 'red' : 'default'} />
			{#if error}<Helper color="red">{error}</Helper>{/if}
		</div>
		<Checkbox name="plusOne">Bringing someone</Checkbox>
		<Button type="submit" loading={saving}>Add</Button>
	</form>
</Modal>
```

### 5. Search in the URL

A plain GET form changes the URL, and `load` runs again because it reads `url`. This works without JavaScript too.

```svelte src/routes/guests/SearchBox.svelte
<script lang="ts">
	import { Search } from 'flowbite-svelte';
	let { value }: { value: string } = $props();
</script>

<form data-sveltekit-reset="false" data-sveltekit-replacestate>
	<Search
		name="q"
		{value}
		placeholder="Search guests"
		oninput={(event) => {
			const input = event.target as HTMLInputElement;
			input.form?.requestSubmit();
		}}
	/>
</form>
```

## Useful Combinations {Recipes}

### Page Numbers in the URL

```svelte
<script lang="ts">
	import { PaginationNav } from 'flowbite-svelte';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';

	let { totalPages }: { totalPages: number } = $props();
	const current = $derived(
		Number(page.url.searchParams.get('page') ?? 1)
	);

	function show(next: number) {
		const params = new URLSearchParams(page.url.searchParams);
		params.set('page', String(next));
		goto(`?${params}`);
	}
</script>

<PaginationNav currentPage={current} {totalPages} onPageChange={show} />
```

### Toasts from Anywhere

One shared class, and one component in the root layout. Only call it in the browser, because module state on the server is shared by every visitor.

```ts src/lib/toasts.svelte.ts
class Toasts {
	list = $state<{ id: number; text: string }[]>([]);
	#next = 0;

	show(text: string) {
		const id = this.#next++;
		this.list.push({ id, text });
		setTimeout(() => {
			this.list = this.list.filter((toast) => toast.id !== id);
		}, 4000);
	}
}

export const toasts = new Toasts();
```

```svelte src/routes/+layout.svelte
<script lang="ts">
	import { Toast, ToastContainer } from 'flowbite-svelte';
	import { toasts } from '#lib/toasts.svelte.ts';
	let { children } = $props();
</script>

{@render children()}

<ToastContainer position="bottom-right">
	{#each toasts.list as toast (toast.id)}
		<Toast>{toast.text}</Toast>
	{/each}
</ToastContainer>
```

### A Loading Bar Between Pages

```svelte
<script lang="ts">
	import { navigating } from '$app/state';
	import { Progressbar } from 'flowbite-svelte';
</script>

{#if navigating.to}
	<Progressbar
		progress={90}
		size="h-1"
		class="fixed inset-x-0 top-0"
	/>
{/if}
```

### A Remote Form with Flowbite Fields

Spread `fields.x.as(...)` onto the Flowbite component. It passes the attributes on to the real input.

```svelte
<script lang="ts">
	import { Button, Helper, Input, Label } from 'flowbite-svelte';
	import { subscribe } from './newsletter.remote.ts';
	const { email } = subscribe.fields;
</script>

<form {...subscribe}>
	<Label for="email">Email</Label>
	<Input id="email" {...email.as('email')} />
	{#each email.issues() as issue}
		<Helper color="red">{issue.message}</Helper>
	{/each}
	<Button type="submit" loading={!!subscribe.pending}>Join</Button>
</form>
```

## Test and Ship {Ship}

### Test a Component

Vitest runs this in a real browser through `vitest-browser-svelte`. `npx sv add vitest` sets it up.

```ts Counter.svelte.test.ts
import { expect, test } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import Counter from './Counter.svelte';

test('counts clicks', async () => {
	render(Counter, { label: 'Clicks' });
	const button = page.getByRole('button');

	await button.click();
	await expect.element(button).toHaveTextContent('Clicks: 1');
});
```

### Test the Whole Page

```ts e2e/guests.test.ts
import { expect, test } from '@playwright/test';

test('adds a guest', async ({ page }) => {
	await page.goto('/guests');
	await page.getByRole('button', { name: 'Add guest' }).click();
	await page.getByLabel('Name').fill('Ada');
	await page.getByRole('button', { name: 'Add', exact: true }).click();
	await expect(page.getByRole('cell', { name: 'Ada' })).toBeVisible();
});
```

| Before you ship | How |
| --- | --- |
| Types and accessibility warnings are clean | `npx sv check` |
| The production build works | `npm run build && npm run preview` |
| Forms work without JavaScript | Turn JavaScript off in dev tools and submit one. |
| Private routes check the user | In `handle` or each server `load`, not in a layout. |
| Every variable is set on the host | Compare with `src/env.ts`. |
| Errors reach you | `handleError` sends the `unknown` ones to your logs. |
