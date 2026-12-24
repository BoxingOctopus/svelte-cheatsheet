<script lang="ts">
	// Sticky search bar + section links. Publishes its height as --sticky-h so section anchors land below it.
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
	let height = $state(0);

	// No cleanup: on client-side navigation the next page's bar sets it before this one is destroyed.
	$effect(() => {
		if (height) document.documentElement.style.setProperty('--sticky-h', `${height}px`);
	});
</script>

<div class="sticky-bar" bind:clientHeight={height}>
	<div class="wrap">{@render children()}</div>
</div>
