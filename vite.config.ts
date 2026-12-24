import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

// Absolute site origin for canonical URLs, Open Graph tags and the sitemap.
// Set SITE_URL to pin a custom domain; on Vercel it falls back to the production domain.
const siteUrl = (
	process.env.SITE_URL ||
	(process.env.VERCEL_PROJECT_PRODUCTION_URL
		? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
		: '')
).replace(/\/+$/, '');

export default defineConfig({
	define: { __SITE_URL__: JSON.stringify(siteUrl) },
	// adapter-static detects Vercel at build time and writes to .vercel/output
	plugins: [tailwindcss(), sveltekit({ adapter: adapter() })]
});
