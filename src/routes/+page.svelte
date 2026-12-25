<script lang="ts">
	import { resolve } from '$app/paths';
	import About from '#lib/components/About.svelte';
	import Banner from '#lib/components/Banner.svelte';
	import CodeBlock from '#lib/components/CodeBlock.svelte';
	import LayeredCode from '#lib/components/LayeredCode.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { about } from '#lib/about.ts';
	import { siteName } from '#lib/site.ts';

	let { data } = $props();

	const guides = [
		{ path: '/svelte', layer: 'svelte', title: 'Svelte', text: 'Runes, snippets, bindings, attachments, motion, context and async components.', find: 'How do I share state between files?' },
		{ path: '/sveltekit', layer: 'kit', title: 'SvelteKit', text: 'Routes, load, forms, remote functions, hooks, rendering and deploying.', find: 'Which file do I put this in?' },
		{ path: '/flowbite', layer: 'flowbite', title: 'Flowbite', text: 'Setup, theming, and live previews of the components you use most.', find: 'What does that component look like?' },
		{ path: '/together', layer: 'stack', title: 'Put It Together', text: 'One feature built with all three, plus recipes for toasts, paging and modals.', find: 'How do the pieces connect?' },
		{ path: '/upgrading', layer: 'stack', title: 'Upgrading', text: 'Old syntax on the left, new on the right, for Svelte 5 and SvelteKit 3.', find: 'This tutorial says export let. Now what?' }
	] as const;
</script>

<Seo
	title={siteName}
	description="Svelte 5, SvelteKit 3 and Flowbite Svelte on a few searchable pages: copyable code samples, diagrams and live component previews."
/>

<Banner title="The Svelte Stack" eyebrow="Svelte 5, SvelteKit 3 and Flowbite Svelte" layer="stack">
	Three tools that make one app, and the code you keep looking up for each of them. Every sample can be copied, and every page can be filtered.
</Banner>

<div class="wrap">
	<section class="section" id="what-and-why">
		<h2>{about.title}</h2>
		<About />
	</section>

	<section class="section">
		<h2>Who Does What</h2>
		<p class="text-muted">This is one ordinary page. The color beside each line shows where it comes from.</p>
		<LayeredCode lines={data.lines} />
	</section>

	<section class="section">
		<h2>Find Your Page</h2>
		<ul class="border-t border-rule">
			{#each guides as { path, layer, title, text, find } (path)}
				<li data-layer={layer} class="border-b border-rule">
					<a href={resolve(path)} class="guide">
						<span class="font-display text-[24px] leading-tight text-accent">{title}</span>
						<span>{text}</span>
						<span class="text-muted">“{find}”</span>
					</a>
				</li>
			{/each}
		</ul>
	</section>

	<section class="section">
		<h2>Start a New App</h2>
		<p class="text-muted">Run these, then put the four lines of CSS at the top of <code>src/app.css</code>. Add your own <code class="whitespace-nowrap">--color-primary-*</code> colors and you're ready to build.</p>
		<div class="cards">
			<div class="card"><CodeBlock {...data.setup} lang="bash" /></div>
			<div class="card"><CodeBlock {...data.css} lang="css" file="src/app.css" /></div>
		</div>
	</section>
</div>

<style>
	.guide { display: grid; gap: 4px 28px; padding: 16px 12px; color: var(--fg); text-decoration: none; }
	.guide:hover { background: color-mix(in srgb, var(--accent) 9%, transparent); }
	@media (min-width: 900px) {
		.guide { grid-template-columns: 210px minmax(0, 1fr) 320px; align-items: baseline; }
	}
</style>
