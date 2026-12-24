<script lang="ts">
	const steps = [
		{ ask: 'Does the value ever change?', on: 'No', rune: 'const', note: 'A plain variable. No rune.' },
		{ ask: 'Does it come from the parent component?', on: 'Yes', rune: '$props()', note: 'Add $bindable() if the parent may bind to it.' },
		{ ask: 'Can you work it out from other values?', on: 'Yes', rune: '$derived()', note: 'It can never get out of step.' },
		{ ask: 'Is it big, and only ever replaced whole?', on: 'Yes', rune: '$state.raw()', note: 'Skips the deep tracking.' }
	];
</script>

<figure class="diagram">
	<ol>
		{#each steps as { ask, on, rune, note } (ask)}
			<li>
				<div class="node ask">{ask}</div>
				<span class="branch"><b>{on}</b><svg viewBox="0 0 30 10" width="30" height="10" aria-hidden="true"><path d="M0 5h24M20 1l5 4-5 4" /></svg></span>
				<div class="node" data-layer="svelte">
					<span class="name">{rune}</span>
					<p>{note}</p>
				</div>
			</li>
		{/each}
		<li class="last">
			<div class="node" data-layer="svelte">
				<span class="name">$state()</span>
				<p>Everything else that changes.</p>
			</div>
		</li>
	</ol>
	<figcaption>Start at the top, and stop at the first match. <code>$effect</code> isn't here because it doesn't hold a value: it's for reaching outside Svelte, to a canvas, a timer or a chart library.</figcaption>
</figure>

<style>
	ol { display: grid; gap: 22px; max-width: 760px; }
	li { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) 74px minmax(0, 1fr); align-items: center; }
	/* The line down to the next question */
	li:not(.last)::after { content: ''; position: absolute; left: 24px; top: 100%; height: 22px; border-left: 1.6px solid var(--muted); }
	.ask { font-weight: 500; align-self: stretch; display: flex; align-items: center; }
	.branch { display: grid; justify-items: center; font-size: 13px; }
	.branch svg { width: 30px; }
	.branch path { stroke: var(--muted); stroke-width: 1.6; fill: none; }
	.last { grid-template-columns: minmax(0, 1fr); max-width: calc(50% - 37px); }
	@media (max-width: 560px) {
		li { grid-template-columns: minmax(0, 1fr) 46px minmax(0, 1fr); }
		.last { max-width: none; }
	}
</style>
