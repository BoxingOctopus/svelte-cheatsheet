<script lang="ts">
	// A whole cheat sheet page: banner, sticky filter with section links, then the sections.
	import type { Block, Sheet } from '#lib/sheet.ts';
	import { diagrams } from '#lib/diagrams.ts';
	import Banner from './Banner.svelte';
	import Callout from './Callout.svelte';
	import FilterInput from './FilterInput.svelte';
	import SampleCard from './SampleCard.svelte';
	import SectionLinks from './SectionLinks.svelte';
	import Seo from './Seo.svelte';
	import SheetTable from './SheetTable.svelte';
	import StickyBar from './StickyBar.svelte';

	let { sheet }: { sheet: Sheet } = $props();

	let query = $state('');
	const words = $derived(query.trim().toLowerCase().split(/\s+/).filter(Boolean));
	const matches = (text: string) => words.every((word) => text.includes(word));

	/** While filtering, only cards and table rows are kept: they are the things you look up. */
	function narrow(block: Block): Block | undefined {
		if (block.kind === 'cards') {
			const cards = block.cards.filter((card) => matches(card.text));
			return cards.length ? { ...block, cards } : undefined;
		}
		if (block.kind === 'table') {
			const rows = block.rows.filter((row) => matches(row.text));
			return rows.length ? { ...block, rows } : undefined;
		}
	}

	const count = (blocks: Block[]) =>
		blocks.reduce((n, b) => n + (b.kind === 'cards' ? b.cards.length : b.kind === 'table' ? b.rows.length : 0), 0);

	const total = $derived(count(sheet.sections.flatMap((s) => s.blocks)));
	const sections = $derived(
		words.length
			? sheet.sections
					.map((s) => ({ ...s, blocks: s.blocks.map(narrow).filter((b) => b !== undefined) }))
					.filter((s) => s.blocks.length)
			: sheet.sections
	);
	const shown = $derived(count(sections.flatMap((s) => s.blocks)));
</script>

<Seo title={sheet.title} description={sheet.description} />

<div data-layer={sheet.layer}>
	<Banner title={sheet.title} eyebrow={sheet.eyebrow} layer={sheet.layer}>{@html sheet.lede}</Banner>

	<StickyBar>
		<FilterInput
			bind:value={query}
			placeholder="Filter this page"
			label="Filter samples and table rows"
			count={words.length ? `${shown} of ${total}` : `${total} entries`}
		/>
		<SectionLinks links={sections} />
	</StickyBar>

	<div class="wrap">
		{#each sections as section (section.id)}
			<section class="section" id={section.id}>
				<h2>{section.title}</h2>
				{#each section.blocks as block, i (i)}
					{#if block.kind === 'html'}
						<div class="prose-bits text-muted">{@html block.html}</div>
					{:else if block.kind === 'callout'}
						<Callout tone={block.tone}>{@html block.html}</Callout>
					{:else if block.kind === 'diagram'}
						{const Diagram = $derived(diagrams[block.name])}
						{#if Diagram}<Diagram />{/if}
					{:else if block.kind === 'table'}
						<SheetTable head={block.head} rows={block.rows} />
					{:else}
						<div class="cards">
							{#each block.cards as card (card.title)}<SampleCard {card} />{/each}
						</div>
					{/if}
				{/each}
			</section>
		{:else}
			<p class="py-12 text-muted">Nothing on this page matches “{query}”. Try fewer words, or another page.</p>
		{/each}
	</div>
</div>
