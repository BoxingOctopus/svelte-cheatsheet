import { loadSheet } from '#lib/server/sheet.ts';

export const load = () => ({ sheet: loadSheet('sveltekit') });
