<script lang="ts">
	// The filter box at the top of each sheet: a Flowbite input with a search icon and a match count.
	import { Input, Badge } from 'flowbite-svelte';
	import { Search } from '@lucide/svelte';

	let {
		value = $bindable(''),
		placeholder,
		label,
		count
	}: { value?: string; placeholder: string; label: string; count: string } = $props();
</script>

<div class="flex items-center gap-3 pt-2.5">
	<Input type="search" bind:value {placeholder} autocomplete="off" aria-label={label} class="ps-9 text-[15px]" wrapperClass="min-w-0 flex-1">
		{#snippet left()}<Search size={16} class="text-muted" aria-hidden="true" />{/snippet}
	</Input>
	<div aria-live="polite"><Badge color="gray" large class="shrink-0 whitespace-nowrap">{count}</Badge></div>
</div>
