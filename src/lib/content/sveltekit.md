---
title: SvelteKit
eyebrow: SvelteKit 3.7 on Vite 8
description: SvelteKit 3 cheat sheet: routing, load functions, form actions, remote functions, hooks, page options, environment variables and deploying, with diagrams.
lede: The framework around Svelte. Folders become routes, load functions fetch the data, forms work before JavaScript arrives, and adapters package the result for wherever you host it.
layer: kit
---

## Set Up {Setup}

### Create, Add, Check

```bash
npx sv create my-app
npx sv add tailwindcss vitest playwright
npx sv add sveltekit-adapter="adapter:vercel"

npm run dev -- --open
npm run build && npm run preview
npx sv check
```

### vite.config.ts

SvelteKit 3 is configured here. There is no `svelte.config.js` any more.

```ts vite.config.ts
import adapter from '@sveltejs/adapter-auto';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			adapter: adapter(),
			compilerOptions: { experimental: { async: true } },
			experimental: { remoteFunctions: true }
		})
	]
});
```

### The #lib Alias

`#lib` replaces `$lib`. It is a plain Node subpath import that you declare yourself, so imports need their file extension.

```json package.json
{
	"imports": {
		"#lib": "./src/lib/index.ts",
		"#lib/*": "./src/lib/*"
	}
}
```

```ts
import { formatDate } from '#lib/dates.ts';
import Card from '#lib/components/Card.svelte';
```

### tsconfig.json

```json tsconfig.json
{
	"extends": "$app/tsconfig",
	"include": ["src", "test", "*"],
	"exclude": ["src/service-worker"]
}
```

| Path | What goes there |
| --- | --- |
| `src/routes/` | Pages, layouts and endpoints. The folders are the URLs. |
| `src/lib/` | Shared code, imported through `#lib`. |
| `src/lib/server/` | Server-only code. Importing it in the browser is an error. |
| `src/app.html` | The HTML shell around every page. |
| `src/error.html` | Last-resort error page. |
| `src/hooks.server.ts` | Runs on every request. |
| `src/hooks.client.ts` | Client-side error handling and startup. |
| `src/params.ts` | Param matchers. |
| `src/env.ts` | Environment variables your app needs. |
| `static/` | Files served as they are, such as `robots.txt`. |

## Routing

Each folder in `src/routes` is part of a URL. Files that start with `+` have a job; anything else in the folder is ignored, so you can keep components next to the page that uses them. Pick a URL to see which files build it.

```diagram
RouteExplorer
```

| File | Job | Runs on |
| --- | --- | --- |
| `+page.svelte` | The page. | Server, then browser |
| `+page.ts` | Load data for the page. Set page options. | Server, then browser |
| `+page.server.ts` | Load private data. Handle form actions. | Server |
| `+layout.svelte` | Wraps every page below it. | Server, then browser |
| `+layout.ts` | Load data for a layout and everything inside it. | Server, then browser |
| `+layout.server.ts` | The same, server only. | Server |
| `+error.svelte` | Shown when something below it fails. | Server, then browser |
| `+server.ts` | API endpoint. | Server |

| Folder name | Matches |
| --- | --- |
| `blog/[slug]` | `/blog/anything`, as `params.slug` |
| `docs/[...path]` | `/docs`, `/docs/a`, `/docs/a/b` |
| `[[lang]]/about` | `/about` and `/en/about` |
| `items/[id=integer]` | Only when the `integer` matcher accepts it |
| `(app)/dashboard` | `/dashboard`. The group shares a layout without changing the URL. |
| `[x+2e]well-known` | `/.well-known`. Escapes special characters by hex code. |

### Layout

```svelte src/routes/+layout.svelte
<script lang="ts">
	import '../app.css';
	import { page } from '$app/state';
	let { data, children } = $props();
</script>

<nav>
	<a href="/" aria-current={page.url.pathname === '/'}>Home</a>
	<a href="/blog">Blog</a>
</nav>

{@render children()}
```

### Param Matchers

Matchers live in one file. They can convert the value, so `params.id` here is a number.

```ts src/params.ts
import { defineParams } from '@sveltejs/kit/params';
import * as v from 'valibot';

export const params = defineParams({
	integer: v.pipe(v.string(), v.toNumber(), v.integer()),
	fruit: (param) => {
		if (param === 'apple' || param === 'orange') return param;
	}
});
```

### Break Out of a Layout

Add `@` and a folder name to a page or layout to skip the layouts in between. A bare `@` goes back to the root.

```bash
src/routes/(app)/item/[id]/embed/+page@(app).svelte
src/routes/(app)/item/[id]/print/+page@.svelte
```

## Loading Data {Load}

`load` runs before the page renders. What it returns arrives as the `data` prop, fully typed. Every `load` for a page runs at the same time, unless one of them awaits `parent()`.

```diagram
LoadWhere
```

### Server Load

```ts src/routes/blog/[slug]/+page.server.ts
import { error } from '@sveltejs/kit';
import * as db from '#lib/server/db.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const post = await db.getPost(params.slug);
	if (!post) error(404, 'Post not found');

	return { post };
};
```

```svelte src/routes/blog/[slug]/+page.svelte
<script lang="ts">
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
</script>

<h1>{data.post.title}</h1>
<div>{@html data.post.html}</div>
```

### Universal Load

Use the `fetch` you are given. It works with relative URLs, forwards cookies, and reuses the server's response in the browser.

```ts src/routes/items/[id]/+page.ts
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch, params }) => {
	const response = await fetch(`/api/items/${params.id}`);
	return { item: await response.json() };
};
```

### Stream Slow Data

Return a promise from a server `load` without awaiting it. The page renders, and the rest arrives when it's ready.

```ts +page.server.ts
export const load: PageServerLoad = async ({ params }) => {
	return {
		comments: getComments(params.slug), // streams in
		post: await getPost(params.slug)    // waits
	};
};
```

```svelte +page.svelte
{#await data.comments}
	<p>Loading comments…</p>
{:then comments}
	{#each comments as comment (comment.id)}
		<p>{comment.text}</p>
	{/each}
{:catch}
	<p>Comments didn't load.</p>
{/await}
```

### Run Load Again

`load` re-runs when a `params` or `url` value it read changes. You can also ask for it.

```ts
import { invalidate, refreshAll } from '$app/navigation';

// in load:  depends('app:cart')
await invalidate('app:cart');
await invalidate('/api/cart');
await refreshAll();
```

> [!warn] Layout `load` functions don't run on every client-side navigation. Don't rely on one to protect the pages below it. Check the user in `handle`, or in each server `load`.

## Form Actions {Forms}

A form posts to an action on the server. It works without JavaScript. Add `enhance()` and it stops reloading the page.

### The Action

```ts src/routes/login/+page.server.ts
import { fail, redirect } from '@sveltejs/kit';
import * as auth from '#lib/server/auth.ts';
import type { Actions } from './$types';

export const actions = {
	login: async ({ request, cookies }) => {
		const data = await request.formData();
		const email = String(data.get('email') ?? '');
		const password = String(data.get('password') ?? '');

		const session = await auth.login(email, password);
		if (!session) {
			// Send back what they typed, but not the password
			return fail(400, { email, incorrect: true });
		}

		cookies.set('session', session.id);
		redirect(303, '/dashboard');
	},
	register: async () => {
		// ...
	}
} satisfies Actions;
```

### The Form

Since 3.7, `enhance` is an attachment. Before that it was `use:enhance`.

```svelte src/routes/login/+page.svelte
<script lang="ts">
	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';
	let { form }: PageProps = $props();
</script>

<form method="POST" action="?/login" {@attach enhance()}>
	{#if form?.incorrect}
		<p role="alert">Wrong email or password.</p>
	{/if}

	<input name="email" type="email" value={form?.email ?? ''} />
	<input name="password" type="password" />
	<button>Log in</button>
	<button formaction="?/register">Register</button>
</form>
```

### Show a Busy State

```svelte
<script lang="ts">
	import { enhance } from '$app/forms';
	let saving = $state(false);
</script>

<form
	method="POST"
	{@attach enhance(() => {
		saving = true;
		return async ({ update }) => {
			await update({ reset: false });
			saving = false;
		};
	})}
>
	<button disabled={saving}>
		{saving ? 'Saving…' : 'Save'}
	</button>
</form>
```

## Remote Functions {Remote}

Functions you call from a component that always run on the server. They need two experimental options, both shown in [Set Up](#setup), and the API may still change. The SvelteKit docs say they are meant to become the recommended way to talk to the server.

```diagram
RemoteFlow
```

| Function | Use it for |
| --- | --- |
| `query(schema, fn)` | Reading data. Calls with the same argument share one request. |
| `query.batch(schema, fn)` | Grouping calls made together, to avoid one database trip per row. |
| `query.live(schema, fn)` | A live stream from an async generator. |
| `form(schema, fn)` | Writing data from a `<form>`. Works without JavaScript. |
| `command(schema, fn)` | Writing data from anywhere else, such as a button. |
| `prerender(schema, fn)` | Data that only changes when you deploy. |

### Define Them

The file name must include `remote`. Validate arguments, because anyone can call the endpoint.

```ts src/routes/blog/posts.remote.ts
import * as v from 'valibot';
import { error, redirect } from '@sveltejs/kit';
import { query, form, command } from '$app/server';
import * as db from '#lib/server/db.ts';

export const getPosts = query(() => db.allPosts());

export const getPost = query(v.string(), async (slug) => {
	return (await db.getPost(slug)) ?? error(404, 'Not found');
});

export const createPost = form(
	v.object({
		title: v.pipe(v.string(), v.nonEmpty('Add a title')),
		content: v.pipe(v.string(), v.nonEmpty('Write something'))
	}),
	async (post) => {
		const slug = await db.insertPost(post);
		void getPosts().refresh(); // sent back in the same trip
		redirect(303, `/blog/${slug}`);
	}
);

export const like = command(v.string(), async (slug) => {
	await db.addLike(slug);
	void getPost(slug).refresh();
});
```

### Read in a Component

```svelte src/routes/blog/[slug]/+page.svelte
<script lang="ts">
	import { getPost, like } from '../posts.remote.ts';
	let { params } = $props();
	const post = $derived(await getPost(params.slug));
</script>

<h1>{post.title}</h1>
<button onclick={() => like(params.slug)}>
	Like ({post.likes})
</button>
```

### Write with a Form

`fields` gives you names, values and error messages that match the schema.

```svelte src/routes/blog/new/+page.svelte
<script lang="ts">
	import { createPost } from '../posts.remote.ts';
	const { title, content } = createPost.fields;
</script>

<form {...createPost}>
	<label>
		Title
		<input {...title.as('text')} />
	</label>
	{#each title.issues() as issue}
		<p role="alert">{issue.message}</p>
	{/each}

	<textarea {...content.as('text')}></textarea>
	<button disabled={!!createPost.pending}>Publish</button>
</form>
```

### Optimistic Updates

Show the result now. If the command fails, the override is dropped.

```svelte
<button
	onclick={() =>
		like(slug).updates(
			getPost(slug).withOverride((post) => ({
				...post,
				likes: post.likes + 1
			}))
		)}
>Like</button>
```

```ts posts.remote.ts
import { command, requested } from '$app/server';

export const like = command(v.string(), async (slug) => {
	await db.addLike(slug);
	// Accept the refresh the client asked for
	await requested(getPost, 1).refreshAll();
});
```

> [!warn] Every remote function is a public endpoint. Check who is calling inside the function itself. Pages that are fully prerendered can use `prerender` functions, but not `query`.

## Endpoints and Hooks {Server}

```diagram
RequestLifecycle
```

### An API Endpoint

Return any `Response`. Export a function per HTTP method.

```ts src/routes/api/items/+server.ts
import { error } from '@sveltejs/kit';
import * as db from '#lib/server/db.ts';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ url }) => {
	const limit = Number(url.searchParams.get('limit') ?? 20);
	return Response.json(await db.items({ limit }));
};

export const POST: RequestHandler = async (event) => {
	if (!event.locals.user) error(401, 'Log in first');

	const item = await db.insert(await event.request.json());
	return Response.json(item, { status: 201 });
};
```

### Check the User on Every Request

What you put on `event.locals` is available in every server `load`, action, endpoint and remote function.

```ts src/hooks.server.ts
import { redirect } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit/hooks';
import { getUser } from '#lib/server/auth.ts';

export const handle: Handle = async ({ event, resolve }) => {
	event.locals.user = await getUser(
		event.cookies.get('session')
	);

	const isPrivate = event.route.id?.startsWith('/(app)');
	if (isPrivate && !event.locals.user) redirect(303, '/login');

	const response = await resolve(event);
	response.headers.set('x-frame-options', 'DENY');
	return response;
};
```

### Type Your Locals

```ts src/app.d.ts
declare global {
	namespace App {
		interface Locals {
			user: { id: string; name: string } | null;
		}
		interface Error {
			errorId?: string;
		}
		interface PageState {
			showModal?: boolean;
		}
	}
}

export {};
```

### Report Errors

`kind` tells you where the error came from. Only `unknown` ones are surprises worth reporting.

```ts src/hooks.server.ts
import type { HandleServerError } from '@sveltejs/kit/hooks';

export const handleError: HandleServerError = (input) => {
	if (input.kind !== 'unknown') return input.error;

	const errorId = crypto.randomUUID();
	report(input.error, { errorId, url: input.event.url });
	return { message: 'Something went wrong', errorId };
};
```

### Read a Request from a Helper

```ts src/lib/server/auth.ts
import { redirect } from '@sveltejs/kit';
import { getRequestEvent } from '$app/server';

export function requireUser() {
	const { locals } = getRequestEvent();
	if (!locals.user) redirect(303, '/login');
	return locals.user;
}
```

> [!warn] Never keep a visitor's data in a variable at the top of a server module. One server handles many people, so the next visitor would see it. Use cookies, a database, or `event.locals`.

| Helper | What it does |
| --- | --- |
| `error(404, 'Not found')` | Stop and show the nearest `+error.svelte`. You don't need `throw`. |
| `redirect(303, '/login')` | Stop and go somewhere else. Don't call it inside `try`. |
| `redirect(307, url, { external: true })` | Go to another site. This has to be explicit in version 3. |
| `fail(400, { email })` | Return validation errors from an action. |
| `invalid(issue.qty('Sold out'))` | Return validation errors from a remote form. |
| `cookies.set('theme', 'dark')` | Set a cookie. `httpOnly`, `secure` and `path: '/'` are the defaults. |

## Page Options {Rendering}

Export these from a page or layout file. A layout sets the default for everything inside it, and a page can override that.

```diagram
RenderModes
```

| Option | What it does |
| --- | --- |
| `export const prerender = true;` | Build the page as static HTML. |
| `export const prerender = 'auto';` | Prerender the paths SvelteKit finds and render the rest on request. |
| `export const ssr = false;` | Skip server rendering. The page renders only in the browser. |
| `export const csr = false;` | Send no JavaScript. |
| `export const trailingSlash = 'always';` | Use `/about/` instead of `/about`. |

### List Dynamic Pages to Prerender

SvelteKit follows links to find pages. Add `entries` for the ones nothing links to.

```ts src/routes/blog/[slug]/+page.server.ts
import type { EntryGenerator } from './$types';
import * as db from '#lib/server/db.ts';

export const prerender = true;

export const entries: EntryGenerator = async () => {
	const posts = await db.allPosts();
	return posts.map(({ slug }) => ({ slug }));
};
```

## Navigation and URLs {Navigation}

Use ordinary `<a>` tags. SvelteKit takes over the click, and preloads the page when someone hovers over the link.

### page and navigating

```svelte
<script lang="ts">
	import { page, navigating, updated } from '$app/state';
</script>

<svelte:head><title>{page.data.title}</title></svelte:head>

<p>{page.url.pathname}, status {page.status}</p>
{#if navigating.to}<progress></progress>{/if}
{#if updated.current}
	<button onclick={() => location.reload()}>Update</button>
{/if}
```

### goto

```ts
import { goto } from '$app/navigation';

await goto('/search?q=svelte');
await goto('?page=2', { reset: false });     // keep scroll
await goto('/login', { replace: true });     // no history entry
```

### Modals with a Back Button

A shallow `goto` adds a history entry without leaving the page, so the back button closes the modal.

```svelte
<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import Modal from './Modal.svelte';

	const open = () =>
		goto('', { shallow: true, state: { showModal: true } });
</script>

<button onclick={open}>Details</button>
{#if page.state.showModal}
	<Modal onclose={() => history.back()} />
{/if}
```

### Keep Half-Typed Input

A snapshot restores what someone typed when they come back to the page.

```svelte
<script lang="ts">
	import { snapshot } from '$app/navigation';
	let comment = $state('');

	snapshot({
		capture: () => comment,
		restore: (value) => (comment = value)
	});
</script>

<textarea bind:value={comment}></textarea>
```

### Build URLs Safely

Both add the base path when your app isn't at the root of its domain. Route IDs start with `/`, but asset paths don't.

```ts
import { asset, resolve } from '$app/paths';

resolve('/blog/[slug]', { slug: 'hello' }); // /blog/hello
asset('logo.svg');                          // /logo.svg
```

| Link attribute | What it does |
| --- | --- |
| `data-sveltekit-preload-data="hover"` | Load the page's data on hover. New projects set this on `<body>`. |
| `data-sveltekit-preload-data="tap"` | Wait for the press. Better for data that changes fast. |
| `data-sveltekit-preload-code="viewport"` | Load the code once the link is visible. |
| `data-sveltekit-reload` | Let the browser do a full page load. |
| `data-sveltekit-reset="false"` | Keep the scroll position and focus. |

## Environment Variables {Env}

List what your app needs in `src/env.ts`. Everything is private unless you say otherwise, and the app won't start with a missing or invalid value.

### Declare

```ts src/env.ts
import { defineEnvVars } from '@sveltejs/kit/env';
import * as v from 'valibot';

export const variables = defineEnvVars({
	DATABASE_URL: {
		description: 'Postgres connection string',
		schema: v.pipe(v.string(), v.url())
	},
	PLAUSIBLE_DOMAIN: { public: true },
	SHOW_DEBUG: {
		public: true,
		static: true, // inlined, so unused code is removed
		schema: (value) => value === 'true'
	}
});
```

### Use

```ts
// Server only. Importing this in the browser is an error.
import { DATABASE_URL } from '$app/env/private';

// Anywhere
import { PLAUSIBLE_DOMAIN } from '$app/env/public';
import { browser, building, dev, version } from '$app/env';
```

## Deploying

An adapter turns the build into what your host expects. `adapter-auto` picks one for common hosts, but installing the real one lets you set its options.

| Adapter | For |
| --- | --- |
| `@sveltejs/adapter-vercel` | Vercel functions, ISR and image optimization. |
| `@sveltejs/adapter-static` | Fully prerendered sites on any static host. |
| `@sveltejs/adapter-node` | Your own Node server. |
| `@sveltejs/adapter-bun` | Your own Bun server. |
| `@sveltejs/adapter-cloudflare` | Cloudflare Workers. |
| `@sveltejs/adapter-netlify` | Netlify. |

### Vercel

```ts vite.config.ts
import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({ adapter: adapter({ regions: ['iad1'] }) })
	]
});
```

```ts src/routes/products/+page.server.ts
import type { Config } from '@sveltejs/adapter-vercel';

// Cache the page, and rebuild it at most once a minute
export const config: Config = { isr: { expiration: 60 } };
```

### Static Site

This site is built this way. Vercel needs no adapter options for it.

```ts src/routes/+layout.ts
export const prerender = true;
```

```ts vite.config.ts
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [sveltekit({ adapter: adapter() })]
});
```
