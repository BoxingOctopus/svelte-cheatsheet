<script lang="ts">
	import ArrowHead from '#lib/components/ArrowHead.svelte';
	const id = $props.id();
	const arrow = `url(#${id})`;

	const nodes = [
		{ x: 310, y: 10, layer: '', name: 'Database', note: 'the saved truth', mono: false },
		{ x: 600, y: 110, layer: 'kit', name: 'load', note: '+page.server.ts', mono: true },
		{ x: 600, y: 260, layer: 'svelte', name: 'data, $derived', note: '+page.svelte', mono: true },
		{ x: 310, y: 350, layer: 'flowbite', name: 'Table, Modal, Button', note: 'what people see and press', mono: false },
		{ x: 20, y: 260, layer: 'svelte', name: '<form> and enhance()', note: 'sends without a reload', mono: true },
		{ x: 20, y: 110, layer: 'kit', name: 'actions', note: 'check it, then save it', mono: true }
	];
</script>

<figure class="diagram">
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<div class="canvas" tabindex="0" role="group" aria-label="Diagram: the round trip">
		<svg viewBox="0 0 860 430" style="min-width: 700px" role="img" aria-label="A loop. The database feeds load, load feeds the page, the page fills Flowbite components, a form sends changes, an action saves them to the database, and load runs again.">
			<ArrowHead {id} />
			<path class="edge" d="M552 45 C 660 45, 720 62, 720 105" marker-end={arrow} />
			<path class="edge" d="M720 182 V 255" marker-end={arrow} />
			<path class="edge" d="M720 332 C 720 372, 660 386, 556 386" marker-end={arrow} />
			<path class="edge" d="M308 386 C 200 386, 140 372, 140 336" marker-end={arrow} />
			<path class="edge" d="M140 258 V 185" marker-end={arrow} />
			<path class="edge" d="M140 108 C 140 62, 200 45, 305 45" marker-end={arrow} />
			{#each nodes as { x, y, layer, name, note, mono } (name)}
				<rect class={['box', layer]} {x} {y} width="240" height="70" rx="6" style="stroke-width: 2" />
				<text x={x + 120} y={y + 31} text-anchor="middle" font-size="16" class={['strong', { mono }]}>{name}</text>
				<text class="sub" x={x + 120} y={y + 53} text-anchor="middle" font-size="13.5">{note}</text>
			{/each}
			<text x="430" y="210" text-anchor="middle" font-size="16" class="strong">After every action,</text>
			<text x="430" y="232" text-anchor="middle" font-size="16" class="strong">load runs again.</text>
		</svg>
	</div>
	<ul class="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[14px]">
		<li><span class="key" style="background: var(--svelte)"></span>Svelte</li>
		<li><span class="key" style="background: var(--kit)"></span>SvelteKit</li>
		<li><span class="key" style="background: var(--flowbite)"></span>Flowbite</li>
	</ul>
</figure>

<style>
	.key { display: inline-block; width: 12px; height: 12px; margin-right: 7px; border-radius: 2px; }
</style>
