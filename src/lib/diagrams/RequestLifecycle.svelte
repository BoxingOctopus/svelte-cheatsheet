<script lang="ts">
	const steps = [
		{ name: 'reroute', note: 'Optional. Maps a URL to a different route.' },
		{ name: 'handle', note: 'Your code runs first. Set event.locals here.' },
		{ name: 'Match a route', note: 'Find the folder that fits the URL.', plain: true }
	];
	const branches = [
		{ title: 'An endpoint', steps: [{ name: '+server.ts', note: 'GET, POST and so on. Returns a Response.' }] },
		{ title: 'A form post', steps: [{ name: 'actions', note: 'Your action runs, then the page loads as usual.' }] },
		{ title: 'A page', steps: [{ name: 'load', note: 'Every layout and page load, at the same time.' }, { name: '+page.svelte', note: 'Svelte renders the HTML.', svelte: true }] }
	];
</script>

<figure class="diagram">
	<div class="flow">
		<div class="row">
			{#each steps as { name, note, plain } (name)}
				<div class="node step" data-layer={plain ? undefined : 'kit'}>
					<span class={plain ? 'font-semibold' : 'name'}>{name}</span>
					<p>{note}</p>
				</div>
			{/each}
		</div>
		<div class="branches">
			{#each branches as { title, steps } (title)}
				<div class="grid content-start gap-2">
					<p class="text-[14px] font-semibold">{title}</p>
					{#each steps as step (step.name)}
						<div class="node" data-layer={'svelte' in step ? 'svelte' : 'kit'}>
							<span class="name">{step.name}</span>
							<p>{step.note}</p>
						</div>
					{/each}
				</div>
			{/each}
		</div>
		<div class="node out">
			<span class="font-semibold">Back through <code>handle</code></span>
			<p>Add headers to the response, and it goes out. If anything threw, <code>handleError</code> hears about it first.</p>
		</div>
	</div>
	<figcaption>What happens to one request on the server, from top to bottom.</figcaption>
</figure>

<style>
	.flow { display: grid; gap: 28px; }
	.row, .branches { display: grid; gap: 28px; position: relative; }
	.branches { gap: 18px; border-top: 1.6px solid var(--muted); padding-top: 14px; }
	/* Arrows between the steps: down on a phone, across on a wider screen */
	.step { position: relative; }
	.step::after { content: '↓'; position: absolute; left: 50%; bottom: -26px; translate: -50% 0; color: var(--muted); line-height: 1; font-size: 18px; }
	.out { position: relative; }
	.out::before { content: '↓'; position: absolute; left: 50%; top: -25px; translate: -50% 0; color: var(--muted); line-height: 1; font-size: 18px; }
	@media (min-width: 760px) {
		.row { grid-template-columns: repeat(3, 1fr); gap: 34px; }
		.branches { grid-template-columns: repeat(3, 1fr); gap: 34px; }
		.step:not(:last-child)::after { content: '→'; left: auto; right: -27px; bottom: auto; top: 50%; translate: 0 -50%; }
	}
</style>
