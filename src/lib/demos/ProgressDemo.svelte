<script lang="ts">
	import {
		Button, Progressbar, Skeleton, Spinner
	} from 'flowbite-svelte';
	let progress = $state(40);
</script>

<div class="grid gap-5">
	<Progressbar {progress} labelOutside="Uploading" animate />
	<Button
		color="alternative"
		class="w-fit"
		onclick={() => (progress = (progress + 20) % 120)}
	>
		Move the bar
	</Button>
	<div class="flex items-center gap-3">
		<Spinner size="6" /> Loading…
	</div>
	<Skeleton size="sm" />
</div>
