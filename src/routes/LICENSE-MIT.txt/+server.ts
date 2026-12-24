// Serves the repo's own license file, so the footer link works for people who can't open the repo.
import text from '../../../LICENSE-MIT?raw';

export const prerender = true;

export const GET = () => new Response(text, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
