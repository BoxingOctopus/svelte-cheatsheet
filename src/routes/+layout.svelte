<script lang="ts">
	import '../app.css';
	import { asset, resolve } from '$app/paths';
	import { ThemeProvider } from 'flowbite-svelte';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import { theme } from '#lib/flowbite-theme.ts';
	import { license, pages, sampleLicense } from '#lib/site.ts';

	let { children } = $props();

	const links = pages.slice(1).map((p) => ({ href: resolve(p.path), label: p.label }));
</script>

<ThemeProvider {theme}>
	<div class="site">
		<a class="skip-link" href="#main">Skip to content</a>

		<SiteHeader name="The Svelte Stack" {links}>
			{#snippet mark()}<img src={asset('favicon.svg')} alt="" width="26" height="26" />{/snippet}
		</SiteHeader>

		<main id="main">{@render children()}</main>

		<footer class="site-footer">
			<div class="wrap">
				<div>
					<a href={license.url} target="_blank" rel="license noopener">
						<img src={asset('cc-by-nc-sa.svg')} alt={license.name} width="100" height="35" />
					</a>
					<p>
						<a href="https://boxingoctop.us" target="_blank" rel="noopener">A Boxing Octopus Creative Project</a>.
						Licensed under <a href={license.url} target="_blank" rel="license noopener">{license.name}</a>, except for the logos.
						Code samples: <a href={resolve(sampleLicense.path)} target="_blank" rel="noopener">{sampleLicense.name}</a>.
					</p>
				</div>
				<p class="trademark">
					Unofficial, and not affiliated with or endorsed by the Svelte or Flowbite projects. Their names and logos belong to them.
					Official docs: <a href="https://svelte.dev/docs" target="_blank" rel="noopener">svelte.dev</a> and
					<a href="https://flowbite-svelte.com" target="_blank" rel="noopener">flowbite-svelte.com</a>.
				</p>
			</div>
		</footer>
	</div>
</ThemeProvider>
