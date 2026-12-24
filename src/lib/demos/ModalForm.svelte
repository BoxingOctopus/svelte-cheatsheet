<script lang="ts">
	import {
		Button, Helper, Input, Label, Modal
	} from 'flowbite-svelte';

	let open = $state(false);
	let name = $state('');
	let error = $state('');

	function onaction({ action }: { action: string }) {
		if (action !== 'save') return;
		error = name.trim() ? '' : 'Give the project a name.';
		return !error; // false keeps the modal open
	}
</script>

<Button onclick={() => (open = true)}>New project</Button>
{#if name && !open}<span class="ms-3">Created “{name}”.</span>{/if}

<Modal bind:open title="New project" size="xs" form {onaction}>
	<Label for="project-name" class="mb-2">Name</Label>
	<Input id="project-name" name="name" bind:value={name} />
	{#if error}
		<Helper color="red" class="mt-2" role="alert">{error}</Helper>
	{/if}

	{#snippet footer()}
		<Button type="submit" value="save">Create</Button>
		<Button type="submit" value="cancel" color="alternative">
			Cancel
		</Button>
	{/snippet}
</Modal>
