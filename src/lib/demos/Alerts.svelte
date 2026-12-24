<script lang="ts">
	import { Alert } from 'flowbite-svelte';
	import { InfoCircleSolid } from 'flowbite-svelte-icons';
</script>

<div class="grid gap-3">
	<Alert color="blue">
		{#snippet icon()}<InfoCircleSolid class="size-5" />{/snippet}
		<span class="font-medium">Heads up.</span> Trial ends Friday.
	</Alert>
	<Alert color="green" border dismissable>Changes saved.</Alert>
</div>
