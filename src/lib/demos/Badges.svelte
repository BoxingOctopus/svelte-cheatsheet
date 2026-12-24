<script lang="ts">
	import { Badge, Indicator } from 'flowbite-svelte';
</script>

<div class="flex flex-wrap items-center gap-3">
	<Badge>New</Badge>
	<Badge color="green" rounded>
		<Indicator color="green" size="xs" class="me-1.5" />
		Live
	</Badge>
	<Badge color="blue" border>Beta</Badge>
	<Badge color="yellow" large>On hold</Badge>
	<Badge color="gray" dismissable>Filter: Svelte</Badge>
</div>
