<script lang="ts">
	// Arrow marker for the SVG diagrams. Each diagram passes its own ID, since markers are page-wide.
	let { id }: { id: string } = $props();
</script>

<defs>
	<marker {id} viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto-start-reverse">
		<path d="M0 0 10 5 0 10z" fill="var(--muted)" />
	</marker>
</defs>
