// Site-wide metadata used by the navigation, the <Seo> component, the sitemap and robots.txt.

export const siteName = 'The Svelte Stack Cheat Sheet';

/** Absolute origin, e.g. "https://example.vercel.app", or '' when unknown (local dev). */
export const siteUrl = __SITE_URL__;

/** Social share image, served from /static. */
export const shareImage = {
	path: '/og-image.png',
	width: 1200,
	height: 630,
	alt: 'The Svelte Stack Cheat Sheet: Svelte, SvelteKit and Flowbite Svelte'
};

/** The guides (LICENSE) and the code samples in them (LICENSE-MIT) have different licenses. */
export const license = { name: 'CC BY-NC-SA 4.0', url: 'https://creativecommons.org/licenses/by-nc-sa/4.0/' };
export const sampleLicense = { name: 'MIT', url: 'https://github.com/BoxingOctopus/svelte-cheatsheet/blob/main/LICENSE-MIT' };

/** Which part of the stack something belongs to. Sets the colour used for it across the site. */
export type Layer = 'svelte' | 'kit' | 'flowbite' | 'stack';

export const pages = [
	{ path: '/', label: 'Overview', layer: 'stack' },
	{ path: '/svelte', label: 'Svelte', layer: 'svelte' },
	{ path: '/sveltekit', label: 'SvelteKit', layer: 'kit' },
	{ path: '/flowbite', label: 'Flowbite', layer: 'flowbite' },
	{ path: '/together', label: 'Put It Together', layer: 'stack' },
	{ path: '/upgrading', label: 'Upgrading', layer: 'stack' }
] as const satisfies { path: string; label: string; layer: Layer }[];

export const absolute = (path: string) => (siteUrl ? siteUrl + path : path);
