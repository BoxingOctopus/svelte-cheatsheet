<script lang="ts">
	// The official marks. SvelteKit shares Svelte's logo, so it gets the same mark with its own name.
	import { asset } from '$app/paths';
	import type { Layer } from '#lib/site.ts';

	let { layer }: { layer: Layer } = $props();

	const all = [
		{ layer: 'svelte', src: asset('svelte-logo.svg'), name: 'Svelte' },
		{ layer: 'kit', src: asset('svelte-logo.svg'), name: 'SvelteKit' },
		{ layer: 'flowbite', src: asset('flowbite-svelte-logo.svg'), name: 'Flowbite Svelte' }
	];
	const logos = $derived(layer === 'stack' ? all : all.filter((l) => l.layer === layer));
</script>

<ul class="flex flex-wrap gap-3">
	{#each logos as { src, name } (name)}
		<li class={['grid justify-items-center gap-2 rounded-lg bg-white text-[#21212b]', logos.length > 1 ? 'w-26 px-2 py-3 text-[13px] sm:w-30 sm:py-4' : 'px-7 py-5 text-[15px]']}>
			<img {src} alt="" class={logos.length > 1 ? 'h-11 w-auto sm:h-14' : 'h-20 w-auto'} width="80" height="80" />
			<span class="text-center leading-tight font-semibold">{name}</span>
		</li>
	{/each}
</ul>
