<script lang="ts">
	import '../app.css';
	import { page } from '$app/state';
	import { asset, resolve } from '$app/paths';
	import { ThemeProvider, Navbar, NavBrand, Button, Dropdown, DropdownItem, Footer } from 'flowbite-svelte';
	import { Menu, X } from '@lucide/svelte';
	import ThemeToggle from '#lib/components/ThemeToggle.svelte';
	import { theme } from '#lib/flowbite-theme.ts';
	import { license, pages, sampleLicense } from '#lib/site.ts';

	let { children } = $props();
	let menuOpen = $state(false);


	const links = pages.map((p) => ({ ...p, href: resolve(p.path) }));
</script>

<ThemeProvider {theme}>
	<a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-surface focus:p-3">Skip to content</a>

	<div class="wrap">
		<Navbar fluid class="bg-transparent px-0 py-2.5 sm:px-0 dark:bg-transparent" aria-label="Site">
			<NavBrand href={resolve('/')} class="gap-2.5 text-fg no-underline">
				<img src={asset('favicon.svg')} alt="" width="26" height="26" />
				<span class="font-display text-[19px] leading-none">The Svelte Stack</span>
			</NavBrand>
			<div class="flex items-center gap-1">
				<ul class="mr-2 hidden items-center lg:flex">
					{#each links as link (link.href)}
						{const current = $derived(page.url.pathname === link.href)}
						<li>
							<a
								href={link.href}
								aria-current={current ? 'page' : undefined}
								data-layer={link.layer}
								class={['block border-b-2 px-3 py-1.5 text-[15px] text-fg no-underline', current ? 'border-(--fill)' : 'border-transparent hover:border-rule']}
							>
								{link.label}
							</a>
						</li>
					{/each}
				</ul>
				<ThemeToggle />
				<div class="lg:hidden">
					<Button color="alternative" size="xs" class="p-2" aria-label="Menu" title="Menu" aria-haspopup="menu" aria-expanded={menuOpen}>
						{#if menuOpen}<X size={18} aria-hidden="true" />{:else}<Menu size={18} aria-hidden="true" />{/if}
					</Button>
					<Dropdown bind:isOpen={menuOpen} simple placement="bottom-end" activeUrl={page.url.pathname} class="z-50 w-56">
						{#each links as link (link.href)}
							<DropdownItem href={link.href} onclick={() => (menuOpen = false)}>{link.label}</DropdownItem>
						{/each}
					</Dropdown>
				</div>
			</div>
		</Navbar>
	</div>

	<main id="main">{@render children()}</main>

	<div class="wrap">
		<Footer class="mt-16 rounded-none border-t border-rule bg-transparent px-0 py-6 text-sm text-muted shadow-none md:block md:px-0 md:py-6 dark:bg-transparent">
			<p><a href="https://boxingoctop.us" target="_blank" rel="noopener">A Boxing Octopus Creative Project</a></p>
			<div class="my-3 flex flex-wrap items-center gap-x-3 gap-y-2">
				<a href={license.url} target="_blank" rel="license noopener" class="shrink-0">
					<img src={asset('cc-by-nc-sa.svg')} alt="{license.name} license" width="120" height="42" />
				</a>
				<p>
					These guides are licensed under <a href={license.url} target="_blank" rel="license noopener">{license.name}</a>.
					<a href={resolve(sampleLicense.path)} data-sveltekit-reload>Code samples: {sampleLicense.name}</a>
				</p>
			</div>
			<p>
				Unofficial, and not affiliated with or endorsed by the Svelte or Flowbite projects. Their names and logos belong to them, and aren’t covered by these licenses. Official docs:
				<a href="https://svelte.dev/docs" target="_blank" rel="noopener">svelte.dev</a> and
				<a href="https://flowbite-svelte.com" target="_blank" rel="noopener">flowbite-svelte.com</a>.
			</p>
		</Footer>
	</div>
</ThemeProvider>
