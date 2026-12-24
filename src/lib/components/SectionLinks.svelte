<script lang="ts">
	// Jump links to a page's sections, as small Flowbite buttons.
	import { Button } from 'flowbite-svelte';

	let { links, label = 'Sections' }: { links: { id: string; short: string }[]; label?: string } = $props();
</script>

<nav class="toc" aria-label={label}>
	{#each links as { id, short } (id)}
		<Button href="#{id}" color="alternative" size="xs" class="shrink-0 px-2.5 py-1 font-normal">{short}</Button>
	{/each}
</nav>
