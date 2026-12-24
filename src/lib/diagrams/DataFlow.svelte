<script lang="ts">
	import ArrowHead from '#lib/components/ArrowHead.svelte';
	const id = $props.id();
	const arrow = `url(#${id})`;
</script>

<figure class="diagram">
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<div class="canvas" tabindex="0" role="group" aria-label="Diagram: how components pass data">
		<svg viewBox="0 0 860 330" style="min-width: 720px" role="img" aria-label="Three ways to share data. Props go down and callback props go back up. A binding goes both ways. Context passes values to any component below, without passing through the ones in between.">
			<ArrowHead {id} />

			<text x="140" y="22" text-anchor="middle" font-size="16" class="strong">Props and callbacks</text>
			<rect class="box svelte" x="40" y="44" width="200" height="56" rx="6" />
			<text class="mono" x="140" y="77" text-anchor="middle" font-size="15">{'<List>'}</text>
			<path class="edge" d="M95 102 V 246" marker-end={arrow} />
			<path class="edge" d="M185 248 V 104" marker-end={arrow} />
			<rect class="lbl" x="48" y="146" width="94" height="24" />
			<text class="mono" x="95" y="163" text-anchor="middle" font-size="13.5">item=</text>
			<rect class="lbl" x="138" y="184" width="94" height="24" />
			<text class="mono" x="185" y="201" text-anchor="middle" font-size="13.5">onremove=</text>
			<rect class="box svelte" x="40" y="250" width="200" height="56" rx="6" />
			<text class="mono" x="140" y="283" text-anchor="middle" font-size="15">{'<Row>'}</text>

			<text x="430" y="22" text-anchor="middle" font-size="16" class="strong">Binding</text>
			<rect class="box svelte" x="330" y="44" width="200" height="56" rx="6" />
			<text class="mono" x="430" y="77" text-anchor="middle" font-size="15">{'<Settings>'}</text>
			<path class="edge" d="M430 104 V 246" marker-start={arrow} marker-end={arrow} />
			<rect class="lbl" x="376" y="162" width="108" height="24" />
			<text class="mono" x="430" y="179" text-anchor="middle" font-size="13.5">bind:value</text>
			<rect class="box svelte" x="330" y="250" width="200" height="56" rx="6" />
			<text class="mono" x="430" y="283" text-anchor="middle" font-size="15">{'<Slider>'}</text>

			<text x="720" y="22" text-anchor="middle" font-size="16" class="strong">Context</text>
			<rect class="box svelte" x="620" y="44" width="200" height="56" rx="6" />
			<text class="mono" x="720" y="77" text-anchor="middle" font-size="15">{'<App>'}</text>
			<rect class="box" x="650" y="147" width="140" height="56" rx="6" />
			<text class="mono" x="720" y="180" text-anchor="middle" font-size="15">{'<Panel>'}</text>
			<rect class="box svelte" x="620" y="250" width="200" height="56" rx="6" />
			<text class="mono" x="720" y="283" text-anchor="middle" font-size="15">{'<Avatar>'}</text>
			<path class="edge" d="M620 72 C 585 72, 585 278, 616 278" marker-end={arrow} />
			<path class="edge" stroke-dasharray="3 5" d="M720 102 V 145 M720 205 V 248" />
			<rect class="lbl" x="570" y="162" width="48" height="24" />
			<text class="mono" x="594" y="179" text-anchor="middle" font-size="13.5">user</text>
		</svg>
	</div>
	<figcaption>Start with the one on the left. With context, the components in between don't need to know about the value.</figcaption>
</figure>

<style>
	.lbl { fill: var(--surface); }
</style>
