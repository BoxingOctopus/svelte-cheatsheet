<script lang="ts">
	const rows = [
		{ file: '+page.server.ts', kind: 'Server load', first: ['server'], later: ['server'], note: 'Can use the database, secrets and cookies. The browser only gets the result.' },
		{ file: '+page.ts', kind: 'Universal load', first: ['server', 'browser'], later: ['browser'], note: 'Can return anything, even a component. Everything in it is public.' }
	];
</script>

<figure class="diagram">
	<div class="grid gap-7">
		{#each rows as { file, kind, first, later, note } (file)}
			<div class="grid gap-3">
				<div>
					<p class="font-semibold">{kind} <code class="font-normal">{file}</code></p>
					<p class="text-[15px] text-muted">{note}</p>
				</div>
				<div class="lanes">
					<span></span><span class="head">Server</span><span class="head">Browser</span>
					{@render lane('First visit', first)}
					{@render lane('Clicking a link', later)}
				</div>
			</div>
		{/each}
	</div>
	<figcaption>Use a server load when in doubt. If a page has both, the server one runs first and the universal one gets its result as <code>data</code>.</figcaption>
</figure>

{#snippet lane(label: string, places: string[])}
	<span class="text-[14px]">{label}</span>
	{#each ['server', 'browser'] as place (place)}
		<span class={['cell', { on: places.includes(place) }]}>{places.includes(place) ? 'load runs' : 'no'}</span>
	{/each}
{/snippet}

<style>
	.lanes { display: grid; grid-template-columns: minmax(88px, 150px) repeat(2, minmax(0, 220px)); gap: 6px; align-items: center; }
	.head { font-size: 14px; font-weight: 600; text-align: center; }
	.cell { text-align: center; font-size: 14px; padding: 7px; border-radius: 4px; color: var(--muted); background: var(--code-bg); }
	.on { background: #40404f; color: #fff; font-weight: 500; }
</style>
