<script lang="ts">
	const levels = [
		{ where: 'The whole site', code: '@theme { --color-primary-700: … }', note: 'Your colors and fonts, in app.css.' },
		{ where: 'Every component of one kind', code: '<ThemeProvider {theme}>', note: 'Such as square corners on all buttons.' },
		{ where: 'One component, built-in looks', code: '<Button color="blue" size="xs">', note: 'Props the component already has.' },
		{ where: 'One component, anything', code: '<Button class="w-full">', note: 'Or classes={{ … }} for the parts inside.' }
	];
</script>

<figure class="diagram">
	{@render level(0)}
	<figcaption>Each box sits inside the wider one, and can override it.</figcaption>
</figure>

{#snippet level(i: number)}
	<div class="node" data-layer="flowbite" style:background="color-mix(in srgb, var(--flowbite) {i * 6}%, var(--surface))">
		<div class="line">
			<div>
				<span class="font-semibold">{levels[i].where}</span>
				<p>{levels[i].note}</p>
			</div>
			<span class="name">{levels[i].code}</span>
		</div>
		{#if i < levels.length - 1}<div class="mt-3">{@render level(i + 1)}</div>{/if}
	</div>
{/snippet}

<style>
	.line { display: grid; gap: 4px; }
	.line p { color: var(--fg); }
	@media (min-width: 760px) {
		.line { grid-template-columns: 1fr auto; align-items: center; gap: 20px; }
	}
</style>
