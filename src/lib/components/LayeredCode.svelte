<script lang="ts">
	// One page of code with every line marked by the part of the stack it belongs to.
	import type { Layer } from '#lib/site.ts';

	let { lines }: { lines: { layer: string; html: string }[] } = $props();

	const layers: { id: Layer; name: string; job: string }[] = [
		{ id: 'svelte', name: 'Svelte', job: 'Holds the state and keeps the page in step with it.' },
		{ id: 'kit', name: 'SvelteKit', job: 'Loads the data, handles the form, and turns folders into URLs.' },
		{ id: 'flowbite', name: 'Flowbite Svelte', job: 'Supplies the finished button and input, styled with Tailwind.' }
	];
	let picked = $state<Layer>();
</script>

<div class="grid overflow-hidden rounded-lg border border-rule bg-surface lg:grid-cols-[300px_minmax(0,1fr)]">
	<div class="grid content-start border-b border-rule lg:border-r lg:border-b-0">
		{#each layers as { id, name, job } (id)}
			<button data-layer={id} class={['layer', { on: picked === id }]} aria-pressed={picked === id} onclick={() => (picked = picked === id ? undefined : id)}>
				<span class="font-semibold text-accent">{name}</span>
				<span class="text-[15px] text-muted">{job}</span>
			</button>
		{/each}
		<p class="hidden px-5 py-4 text-[14px] text-muted lg:block">Pick one to see only its lines.</p>
	</div>
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<pre class="m-0 overflow-x-auto bg-code py-3 text-[13px] leading-[1.75]" tabindex="0"><code class="block w-max min-w-full">{#each lines as { layer, html }, i (i)}<span class={['line', { dim: picked && picked !== layer }]} data-layer={layer || undefined}>{@html html || ' '}</span>{/each}</code></pre>
</div>

<style>
	.layer { display: grid; gap: 2px; text-align: left; padding: 14px 20px; border-left: 8px solid var(--fill); border-bottom: 1px solid var(--rule); cursor: pointer; }
	.layer:hover, .layer.on { background: color-mix(in srgb, var(--fill) 12%, transparent); }
	.line { display: block; padding: 0 18px; border-left: 8px solid transparent; transition: opacity 0.15s; }
	.line[data-layer] { border-left-color: var(--fill); background: color-mix(in srgb, var(--fill) 8%, transparent); }
	.dim { opacity: 0.3; }
</style>
