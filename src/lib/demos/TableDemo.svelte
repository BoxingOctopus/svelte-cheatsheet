<script lang="ts">
	import {
		Badge, Table, TableBody, TableBodyCell,
		TableBodyRow, TableHead, TableHeadCell
	} from 'flowbite-svelte';

	const orders = [
		{ id: 'A-104', total: 42, paid: true },
		{ id: 'A-105', total: 18, paid: false },
		{ id: 'A-106', total: 65, paid: true }
	];
</script>

<Table hoverable striped>
	<TableHead>
		<TableHeadCell>Order</TableHeadCell>
		<TableHeadCell>Total</TableHeadCell>
		<TableHeadCell>Status</TableHeadCell>
	</TableHead>
	<TableBody>
		{#each orders as order (order.id)}
			<TableBodyRow>
				<TableBodyCell>{order.id}</TableBodyCell>
				<TableBodyCell>${order.total}</TableBodyCell>
				<TableBodyCell>
					<Badge color={order.paid ? 'green' : 'yellow'}>
						{order.paid ? 'Paid' : 'Due'}
					</Badge>
				</TableBodyCell>
			</TableBodyRow>
		{/each}
	</TableBody>
</Table>
