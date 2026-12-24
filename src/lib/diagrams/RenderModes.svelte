<script lang="ts">
	const modes = [
		{ name: 'Server rendered', code: 'the default', build: '', request: 'Load data, render HTML', browser: 'Hydrate, then navigate without reloading', use: 'Anything personal or often changing' },
		{ name: 'Prerendered', code: 'prerender = true', build: 'Load data, render HTML', request: '', browser: 'Hydrate, then navigate without reloading', use: 'Docs, blogs, marketing, this site' },
		{ name: 'Browser only', code: 'ssr = false', build: '', request: 'Send an empty page', browser: 'Load code, then render', use: 'Dashboards behind a login' },
		{ name: 'No JavaScript', code: 'csr = false', build: '', request: 'Load data, render HTML', browser: '', use: 'Pages with nothing interactive' }
	];
	const when = [
		{ key: 'build', label: 'At build' },
		{ key: 'request', label: 'Per request' },
		{ key: 'browser', label: 'In the browser' }
	] as const;
</script>

<figure class="diagram">
	<ul>
		{#each modes as mode (mode.name)}
			<li>
				<div>
					<p class="font-semibold">{mode.name}</p>
					<code>{mode.code}</code>
					<p class="mt-1 text-[14px] text-muted">{mode.use}</p>
				</div>
				<div class="lanes">
					{#each when as { key, label } (key)}
						<div class={['lane', { on: mode[key] }]}>
							<span class="when">{label}</span>
							{mode[key] || 'Nothing'}
						</div>
					{/each}
				</div>
			</li>
		{/each}
	</ul>
	<figcaption>The further left the work happens, the sooner people see the page. Prerendering and <code>csr = false</code> can be combined for a plain HTML site.</figcaption>
</figure>

<style>
	ul { display: grid; gap: 18px; }
	li { display: grid; gap: 10px; }
	.lanes { display: grid; gap: 4px; }
	.lane { padding: 9px 12px; border-radius: 4px; font-size: 14px; color: var(--muted); background: var(--code-bg); }
	.on { background: #40404f; color: #fff; }
	.when { display: block; font-size: 12.5px; }
	@media (min-width: 760px) {
		li { grid-template-columns: 210px minmax(0, 1fr); }
		.lanes { grid-template-columns: repeat(3, minmax(0, 1fr)); }
	}
</style>
