<script lang="ts">
	// Pick a URL to see which files under src/routes build it, and how they nest.
	import { Button } from 'flowbite-svelte';

	type File = { path: string; depth: number; folder?: boolean };
	const tree: File[] = [
		{ path: 'src/routes', depth: 0, folder: true },
		{ path: '+layout.svelte', depth: 1 },
		{ path: '+page.svelte', depth: 1 },
		{ path: '+error.svelte', depth: 1 },
		{ path: '(app)', depth: 1, folder: true },
		{ path: '(app)/+layout.server.ts', depth: 2 },
		{ path: '(app)/+layout.svelte', depth: 2 },
		{ path: '(app)/settings', depth: 2, folder: true },
		{ path: '(app)/settings/+page.svelte', depth: 3 },
		{ path: 'blog', depth: 1, folder: true },
		{ path: 'blog/[slug]', depth: 2, folder: true },
		{ path: 'blog/[slug]/+page.server.ts', depth: 3 },
		{ path: 'blog/[slug]/+page.svelte', depth: 3 },
		{ path: 'api/items', depth: 1, folder: true },
		{ path: 'api/items/+server.ts', depth: 2 }
	];

	const urls = [
		{ url: '/', load: [], nest: ['+layout.svelte', '+page.svelte'], note: 'One layout around one page.' },
		{ url: '/blog/hello', load: ['blog/[slug]/+page.server.ts'], nest: ['+layout.svelte', 'blog/[slug]/+page.svelte'], note: 'params.slug is "hello". The server file loads the post first.' },
		{ url: '/settings', load: ['(app)/+layout.server.ts'], nest: ['+layout.svelte', '(app)/+layout.svelte', '(app)/settings/+page.svelte'], note: 'The (app) folder adds a layout, but not a piece of the URL.' },
		{ url: '/api/items', load: ['api/items/+server.ts'], nest: [], note: 'An endpoint. It answers with data, so no layout and no page.' },
		{ url: '/nope', load: [], nest: ['+layout.svelte', '+error.svelte'], note: 'Nothing matches, so the root error page shows, with status 404.' }
	];

	let picked = $state(1);
	const current = $derived(urls[picked]);
	const used = (path: string) => current.load.includes(path) || current.nest.includes(path);
</script>

<figure class="diagram">
	<div class="mb-4 flex flex-wrap gap-2" role="group" aria-label="Pick a URL">
		{#each urls as { url }, i (url)}
			<Button size="sm" color={i === picked ? 'dark' : 'alternative'} class="font-mono" aria-pressed={i === picked} onclick={() => (picked = i)}>{url}</Button>
		{/each}
	</div>

	<div class="grid gap-6 md:grid-cols-2">
		<ul class="tree">
			{#each tree as { path, depth, folder } (path)}
				<li class={{ folder, used: used(path) }} style:padding-left="{depth * 20 + 8}px">
					{folder && depth > 1 ? path.split('/').at(-1) : folder ? path : path.split('/').at(-1)}{folder ? '/' : ''}
				</li>
			{/each}
		</ul>

		<div class="grid content-start gap-3">
			{#if current.load.length}
				<div class="node" data-layer="kit">
					<p>Runs first, on the server</p>
					{#each current.load as file (file)}<span class="name">{file}</span>{/each}
				</div>
			{/if}
			{#if current.nest.length}
				{@render nested(current.nest)}
			{/if}
			<p class="text-[15px]" aria-live="polite">{current.note}</p>
		</div>
	</div>
	<figcaption>Layouts wrap whatever is inside their folder, from the outside in.</figcaption>
</figure>

{#snippet nested([file, ...rest]: string[])}
	<div class="node" data-layer="svelte">
		<span class="name">{file}</span>
		{#if rest.length}<div class="mt-2.5">{@render nested(rest)}</div>{/if}
	</div>
{/snippet}

<style>
	.tree { font-family: var(--font-mono); font-size: 14px; }
	.tree li { padding-block: 3px; border-left: 4px solid transparent; color: var(--muted); }
	.tree .folder { color: var(--fg); }
	.tree .used { color: var(--fg); font-weight: 500; border-left-color: var(--svelte); background: color-mix(in srgb, var(--svelte) 12%, transparent); }
</style>
