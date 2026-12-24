<script lang="ts">
	import ArrowHead from '#lib/components/ArrowHead.svelte';
	const id = $props.id();
	const arrow = `url(#${id})`;

	const lanes = [
		{ x: 130, name: 'Component', layer: 'svelte' },
		{ x: 430, name: 'posts.remote.ts', layer: 'kit' },
		{ x: 730, name: 'Database', layer: '' }
	];
	const steps = [
		{ y: 100, from: 130, to: 430, text: 'like("hello")' },
		{ y: 145, from: 430, to: 730, text: 'addLike("hello")' },
		{ y: 190, from: 730, to: 430, text: 'done' },
		{ y: 235, from: 430, to: 730, text: 'getPost("hello").refresh()' },
		{ y: 280, from: 730, to: 430, text: 'the new post' },
		{ y: 325, from: 430, to: 130, text: 'result and the new post' }
	];
</script>

<figure class="diagram">
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<div class="canvas" tabindex="0" role="group" aria-label="Diagram: a remote command">
		<svg viewBox="0 0 860 370" style="min-width: 700px" role="img" aria-label="The component calls like. The remote file updates the database, refreshes the getPost query, and sends the result and the new post back in one response.">
			<ArrowHead {id} />
			{#each lanes as { x, name, layer } (name)}
				<path class="edge" stroke-dasharray="3 5" d="M{x} 56 V 360" />
				<rect class={['box', layer]} x={x - 105} y="10" width="210" height="44" rx="6" />
				<text x={x} y="38" text-anchor="middle" font-size="15" class={['strong', { mono: name.includes('.') }]}>{name}</text>
			{/each}
			{#each steps as { y, from, to, text } (y)}
				{const right = $derived(to > from)}
				<path class="edge" d="M{from + (right ? 4 : -4)} {y} H {to + (right ? -4 : 4)}" marker-end={arrow} />
				<text class="mono" x={(from + to) / 2} y={y - 8} text-anchor="middle" font-size="13.5">{text}</text>
			{/each}
		</svg>
	</div>
	<figcaption>One trip from the browser does both jobs: it saves the like, and it brings back the updated post.</figcaption>
</figure>
