<script lang="ts">
	import { TabItem, Tabs } from 'flowbite-svelte';
	let selected = $state('profile');
</script>

<Tabs tabStyle="underline" bind:selected>
	<TabItem key="profile" title="Profile">Your details.</TabItem>
	<TabItem key="billing" title="Billing">Your invoices.</TabItem>
	<TabItem key="team" title="Team" disabled>Hidden.</TabItem>
</Tabs>
