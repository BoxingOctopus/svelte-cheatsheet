import { siteUrl } from '#lib/site.ts';

export const prerender = true;

export function GET() {
	const lines = ['User-agent: *', 'Allow: /'];
	if (siteUrl) lines.push('', `Sitemap: ${siteUrl}/sitemap.xml`);
	return new Response(lines.join('\n') + '\n', { headers: { 'content-type': 'text/plain' } });
}
