<script lang="ts">
	// A note in the site's colours.
	//   tip:  practical advice   warn: things that bite   info: background
	import type { Snippet } from 'svelte';
	import { Lightbulb, TriangleAlert, Info } from '@lucide/svelte';

	let { tone = 'tip', children }: { tone?: 'tip' | 'warn' | 'info'; children: Snippet } = $props();

	const icons = { tip: Lightbulb, warn: TriangleAlert, info: Info };
	const Icon = $derived(icons[tone]);
</script>

<div class="note {tone}" role="note">
	<Icon size={18} aria-hidden="true" />
	<div class="prose-bits min-w-0">{@render children()}</div>
</div>
