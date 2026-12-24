<script lang="ts">
	// A reference table. Cells that hold a single piece of code copy it when clicked.
	import { Table, TableHead, TableHeadCell, TableBody, TableBodyRow, TableBodyCell } from 'flowbite-svelte';
	import type { Row } from '#lib/sheet.ts';
	import { copyText } from '#lib/copy.ts';

	let { head, rows }: { head: string[]; rows: Row[] } = $props();
	let copied = $state('');

	async function copy(text: string, event: Event) {
		if (await copyText(text, (event.currentTarget as HTMLElement).querySelector('code'))) {
			copied = text;
			setTimeout(() => copied === text && (copied = ''), 1200);
		}
	}
</script>

<div class="sheet-table">
	<Table hoverable>
		<TableHead>
			{#each head as h (h)}<TableHeadCell>{@html h}</TableHeadCell>{/each}
		</TableHead>
		<TableBody>
			{#each rows as row (row.text)}
				<TableBodyRow>
					{#each row.cells as cell, i (i)}
						<TableBodyCell>
							{#if cell.copy}
								<button class="cell-copy" title="Copy" onclick={(e) => copy(cell.copy!, e)}>
									{@html cell.html}{#if copied === cell.copy}<span class="text-xs text-accent"> copied</span>{/if}
								</button>
							{:else}
								{@html cell.html}
							{/if}
						</TableBodyCell>
					{/each}
				</TableBodyRow>
			{/each}
		</TableBody>
	</Table>
</div>

<style>
	.cell-copy {
		text-align: left;
		cursor: copy;
		border-radius: 4px;
	}
	.cell-copy :global(code) {
		background: none;
		padding: 0;
		font-weight: 500;
	}
	.cell-copy:hover :global(code) {
		color: var(--accent);
	}
	/* Phones: stack each row instead of scrolling a wide table. */
	@media (max-width: 640px) {
		.sheet-table :global(:is(table, tbody, tr, td)) {
			display: block;
			width: auto;
		}
		.sheet-table :global(thead) {
			display: none;
		}
		.sheet-table :global(tr) {
			padding-block: 8px;
		}
		.sheet-table :global(td) {
			padding-block: 2px;
		}
	}
</style>
