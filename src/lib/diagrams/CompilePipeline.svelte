<script lang="ts">
	import ArrowHead from '#lib/components/ArrowHead.svelte';
	const id = $props.id();
	const arrow = `url(#${id})`;

	const source = [
		{ y: 20, tag: '<script>', note: 'state and logic' },
		{ y: 100, tag: '<button>', note: 'markup' },
		{ y: 180, tag: '<style>', note: 'styles' }
	];
	const output = [
		{ y: 20, name: 'Browser JavaScript', note: 'updates single DOM nodes' },
		{ y: 100, name: 'Server JavaScript', note: 'writes HTML as text' },
		{ y: 180, name: 'Scoped CSS', note: 'only touches this component' }
	];
</script>

<figure class="diagram">
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<div class="canvas" tabindex="0" role="group" aria-label="Diagram: how a Svelte file is compiled">
		<svg viewBox="0 0 860 260" style="min-width: 680px" role="img" aria-label="A .svelte file with script, markup and style goes into the compiler, which writes browser JavaScript, server JavaScript and scoped CSS.">
			<ArrowHead {id} />
			<rect class="box" x="1" y="6" width="236" height="248" rx="8" />
			{#each source as { y, tag, note } (tag)}
				<rect class="box svelte" x="15" y={y} width="208" height="60" rx="6" />
				<text class="mono" x="29" y={y + 26} font-size="15">{tag}</text>
				<text class="sub" x="29" y={y + 46} font-size="13.5">{note}</text>
				<path class="edge" d="M240 {y + 30} C 290 {y + 30}, 290 130, 334 130" marker-end={arrow} />
			{/each}

			<rect x="338" y="80" width="150" height="100" rx="8" fill="#ff3e00" />
			<text x="413" y="125" text-anchor="middle" font-size="18" class="strong" style="fill: #1d0a02">Compiler</text>
			<text x="413" y="147" text-anchor="middle" font-size="13.5" style="fill: #1d0a02">at build time</text>

			{#each output as { y, name, note } (name)}
				<path class="edge" d="M490 130 C 540 130, 540 {y + 30}, 586 {y + 30}" marker-end={arrow} />
				<rect class="box" x="590" y={y} width="264" height="60" rx="6" />
				<text x="606" y={y + 26} font-size="15" class="strong">{name}</text>
				<text class="sub" x="606" y={y + 46} font-size="13.5">{note}</text>
			{/each}
		</svg>
	</div>
	<figcaption>One file in, three pieces out. The server version renders the first HTML, and the browser version takes over from there.</figcaption>
</figure>
