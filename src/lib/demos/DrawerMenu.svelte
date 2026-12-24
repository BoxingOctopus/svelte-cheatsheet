<script lang="ts">
	import { Button, Drawer, Listgroup } from 'flowbite-svelte';
	let open = $state(false);
</script>

<Button color="alternative" onclick={() => (open = true)}>
	Open drawer
</Button>

<Drawer bind:open placement="right" aria-label="Filters">
	<p class="mb-4 text-lg font-semibold">Filters</p>
	<Listgroup items={['In stock', 'On sale', 'New']} active />
</Drawer>
