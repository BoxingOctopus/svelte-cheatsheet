<script lang="ts">
	import {
		Checkbox, Helper, Input, Label, Select, Toggle
	} from 'flowbite-svelte';
	import { SearchOutline } from 'flowbite-svelte-icons';

	let search = $state('');
	let plan = $state('pro');
	let emails = $state(true);
	const plans = [
		{ value: 'free', name: 'Free' },
		{ value: 'pro', name: 'Pro' }
	];
</script>

<div class="grid gap-5 sm:grid-cols-2">
	<div>
		<Label for="demo-search" class="mb-2">Search</Label>
		<Input
			id="demo-search"
			class="ps-10"
			bind:value={search}
			clearable
		>
			{#snippet left()}<SearchOutline class="size-5" />{/snippet}
		</Input>
	</div>
	<div>
		<Label for="demo-plan" class="mb-2">Plan</Label>
		<Select id="demo-plan" items={plans} bind:value={plan} />
	</div>
	<div>
		<Label for="demo-email" color="red" class="mb-2">Email</Label>
		<Input id="demo-email" color="red" value="ada@" />
		<Helper color="red" class="mt-2">Finish the address.</Helper>
	</div>
	<div class="grid content-center gap-3">
		<Toggle bind:checked={emails}>Email me updates</Toggle>
		<Checkbox>Remember me</Checkbox>
	</div>
</div>
