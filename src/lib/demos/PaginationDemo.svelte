<script lang="ts">
	import { PaginationNav } from 'flowbite-svelte';
	let currentPage = $state(3);
</script>

<PaginationNav
	{currentPage}
	totalPages={12}
	visiblePages={3}
	onPageChange={(page) => (currentPage = page)}
/>
