<script lang="ts">
	import { page } from '$app/state';
	import { siteName, siteUrl, shareImage, absolute } from '#lib/site.ts';

	let { title, description }: { title: string; description: string } = $props();

	const fullTitle = $derived(title === siteName ? siteName : `${title} · ${siteName}`);
	const url = $derived(absolute(page.url.pathname));
	const image = absolute(shareImage.path);
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	{#if siteUrl}<link rel="canonical" href={url} />{/if}

	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={siteName} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	{#if siteUrl}<meta property="og:url" content={url} />{/if}
	<meta property="og:image" content={image} />
	<meta property="og:image:width" content={String(shareImage.width)} />
	<meta property="og:image:height" content={String(shareImage.height)} />
	<meta property="og:image:alt" content={shareImage.alt} />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>
