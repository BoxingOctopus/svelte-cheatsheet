<script lang="ts">
	import Sheet from '#lib/components/Sheet.svelte';

	let { data } = $props();
</script>

<Sheet sheet={data.sheet} />
