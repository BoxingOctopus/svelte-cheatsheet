<script lang="ts">
	// Full-width title band, filled with the colour of the part of the stack the page is about.
	import type { Snippet } from 'svelte';
	import type { Layer } from '#lib/site.ts';
	import Logos from './Logos.svelte';

	let { title, eyebrow, layer, children }: { title: string; eyebrow: string; layer: Layer; children: Snippet } = $props();
</script>

<header class="band {layer}">
	<div class="wrap grid items-center gap-x-12 gap-y-8 py-10 sm:py-14 md:grid-cols-[minmax(0,1fr)_auto]">
		<div class="grid min-w-0 gap-4">
			<p class="text-[15px] font-medium">{eyebrow}</p>
			<h1>{title}</h1>
			<p class="max-w-[60ch] text-[18px] leading-relaxed">{@render children()}</p>
		</div>
		<Logos {layer} />
	</div>
</header>

<style>
	/* Dark ink on orange, white on slate and blue: each pair passes WCAG AA for body text. */
	.band {
		background: #ff3e00;
		color: #1d0a02;
	}
	.kit {
		background: #40404f;
		color: #fff;
	}
	.flowbite {
		background: #1c64f2;
		color: #fff;
	}
	.band :global(a) {
		color: inherit;
	}
	.band :global(p code) {
		background: rgb(255 255 255 / 0.22);
	}
</style>
