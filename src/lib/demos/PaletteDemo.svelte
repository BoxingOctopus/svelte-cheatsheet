<script lang="ts">
	import { Button, CommandPalette } from 'flowbite-svelte';

	let open = $state(false);
	let last = $state('');
	const items = ['New post', 'Search orders', 'Log out'].map(
		(label) => ({
			id: label,
			label,
			onselect: () => (last = label)
		})
	);
</script>

<Button color="alternative" onclick={() => (open = true)}>
	Open palette
</Button>
{#if last}<span class="ms-3">Ran “{last}”.</span>{/if}

<CommandPalette bind:open {items} placeholder="What next?" />
