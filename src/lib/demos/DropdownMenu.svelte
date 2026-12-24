<script lang="ts">
	import {
		Button, Dropdown, DropdownDivider, DropdownItem
	} from 'flowbite-svelte';
	import { ChevronDownOutline } from 'flowbite-svelte-icons';

	let open = $state(false);
	let picked = $state('nothing yet');

	function pick(action: string) {
		picked = action;
		open = false;
	}
</script>

<div class="flex flex-wrap items-center gap-3">
	<!-- A Dropdown attaches to the element before it -->
	<div>
		<Button>
			Actions <ChevronDownOutline class="ms-2 size-5" />
		</Button>
		<Dropdown simple bind:isOpen={open}>
			<DropdownItem onclick={() => pick('Edit')}>
				Edit
			</DropdownItem>
			<DropdownItem onclick={() => pick('Share')}>
				Share
			</DropdownItem>
			<DropdownDivider />
			<DropdownItem onclick={() => pick('Archive')}>
				Archive
			</DropdownItem>
		</Dropdown>
	</div>
	<span>Picked: {picked}</span>
</div>
