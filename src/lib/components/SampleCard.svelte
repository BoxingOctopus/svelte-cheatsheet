<script lang="ts">
	// One titled sample: notes, code blocks and live demos, in the order the Markdown has them.
	import type { Card } from '#lib/sheet.ts';
	import { demos } from '#lib/demos.ts';
	import CodeBlock from './CodeBlock.svelte';

	let { card }: { card: Card } = $props();
</script>

<article class={['overflow-hidden rounded-lg border border-rule bg-surface', { wide: card.wide }]}>
	<h3 class="px-3.5 pt-3 pb-2.5">{@html card.title}</h3>
	{#each card.parts as part, i (i)}
		{#if part.kind === 'html'}
			<div class="prose-bits px-3.5 pb-3 text-[15px] text-muted">{@html part.html}</div>
		{:else if part.kind === 'demo'}
			{const Demo = $derived(demos[part.name])}
			<div class="border-t border-rule bg-page p-4">
				{#if Demo}<Demo />{/if}
			</div>
			<CodeBlock code={part.code} html={part.html} lang="svelte" file="{part.name}.svelte" />
		{:else}
			<CodeBlock code={part.code} html={part.html} lang={part.lang} file={part.file} />
		{/if}
	{/each}
</article>
