<script lang="ts">
	import { Button, ButtonGroup } from 'flowbite-svelte';
	let loading = $state(false);

	function save() {
		loading = true;
		setTimeout(() => (loading = false), 1500);
	}
</script>

<div class="flex flex-wrap items-center gap-3">
	<Button onclick={save} {loading}>Save</Button>
	<Button color="alternative">Cancel</Button>
	<Button color="blue" outline>Details</Button>
	<Button color="red" size="xs" pill>Delete</Button>
	<Button disabled>Disabled</Button>
	<ButtonGroup>
		<Button>Day</Button>
		<Button>Week</Button>
		<Button>Month</Button>
	</ButtonGroup>
</div>
