<script lang="ts">
	// Jump links to a page's sections.
	let { links, label = 'Sections' }: { links: { id: string; short: string }[]; label?: string } = $props();
</script>

<nav class="chips" aria-label={label}>
	{#each links as { id, short } (id)}
		<a href="#{id}">{short}</a>
	{/each}
</nav>
