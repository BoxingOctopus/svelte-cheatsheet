<script lang="ts">
	const steps = [
		{ title: 'Commit', note: 'So you can see what each command changed.', layer: undefined },
		{ title: 'Svelte 5', note: 'sv migrate svelte-5, then test. Old syntax can stay for now.', layer: 'svelte' },
		{ title: 'Vite and Node', note: 'Vite 8 and Node 22.17 come before SvelteKit 3.', layer: undefined },
		{ title: 'SvelteKit 3', note: 'sv migrate sveltekit-3, then fix what it marked.', layer: 'kit' },
		{ title: 'Check', note: 'sv check, build, and click through your forms.', layer: undefined }
	];
</script>

<figure class="diagram">
	<ol>
		{#each steps as { title, note, layer }, i (title)}
			<li class="node" data-layer={layer}>
				<span class="font-semibold">{i + 1}. {title}</span>
				<p>{note}</p>
			</li>
		{/each}
	</ol>
</figure>

<style>
	ol { display: grid; gap: 12px; }
	@media (min-width: 900px) {
		ol { grid-template-columns: repeat(5, minmax(0, 1fr)); }
	}
</style>
