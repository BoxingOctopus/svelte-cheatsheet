<script lang="ts">
	// One titled sample: notes, code blocks and live demos, in the order the Markdown has them.
	import type { Card } from '#lib/sheet.ts';
	import { demos } from '#lib/demos.ts';
	import CodeBlock from './CodeBlock.svelte';
	import CopyButton from './CopyButton.svelte';

	let { card }: { card: Card } = $props();

	// With a single sample, Copy sits next to the title. With more, each one gets its own bar.
	const samples = $derived(card.parts.filter((part) => part.kind !== 'html'));
	const only = $derived(samples.length === 1 ? samples[0] : undefined);
	const file = $derived(only?.kind === 'code' && only.file !== card.title.replace(/<[^>]+>/g, '') ? only.file : undefined);
</script>

<article class={['card', { wide: card.wide }]}>
	<div class="card-head">
		<div class="mr-auto min-w-0">
			<h3>{@html card.title}</h3>
			{#if file}<p class="pb-1.5 font-mono text-[13px] break-words text-muted">{file}</p>{/if}
		</div>
		{#if only}<CopyButton code={only.code} label={(only.kind === 'code' && only.file) || 'code'} />{/if}
	</div>
	{#each card.parts as part, i (i)}
		{#if part.kind === 'html'}
			<div class="prose-bits px-4 pb-3.5 text-[15px] text-muted">{@html part.html}</div>
		{:else if part.kind === 'demo'}
			{const Demo = $derived(demos[part.name])}
			<div class="border-t border-rule bg-page p-4">
				{#if Demo}<Demo />{/if}
			</div>
			<CodeBlock code={part.code} html={part.html} lang="svelte" file="{part.name}.svelte" bar={!only} />
		{:else}
			<CodeBlock code={part.code} html={part.html} lang={part.lang} file={part.file} bar={!only} />
		{/if}
	{/each}
</article>
