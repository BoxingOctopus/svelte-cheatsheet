<script lang="ts">
	// A Flowbite Alert in the site's colours.
	//   tip:  practical advice   warn: things that bite   info: background
	import type { Snippet } from 'svelte';
	import { Alert } from 'flowbite-svelte';
	import { Lightbulb, TriangleAlert, Info } from '@lucide/svelte';

	let { tone = 'tip', children }: { tone?: 'tip' | 'warn' | 'info'; children: Snippet } = $props();

	const icons = { tip: Lightbulb, warn: TriangleAlert, info: Info };
	const Icon = $derived(icons[tone]);
	const colours = $derived(
		tone === 'warn'
			? 'bg-(--warn-bg) dark:bg-(--warn-bg) text-fg dark:text-fg'
			: 'bg-surface dark:bg-surface border border-rule text-fg dark:text-fg'
	);
</script>

<!-- role="note": these are static asides, not live alerts that screen readers would announce. -->
<Alert color="gray" role="note" class="items-start rounded-lg text-[15px] {colours}">
	{#snippet icon()}
		<Icon size={18} class="mt-0.5 shrink-0 {tone === 'warn' ? 'text-(--warn)' : 'text-accent'}" aria-hidden="true" />
	{/snippet}
	<div class="prose-bits min-w-0">{@render children()}</div>
</Alert>
