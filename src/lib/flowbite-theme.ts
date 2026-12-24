// Site-wide Flowbite overrides, applied with <ThemeProvider> in +layout.svelte. Colours already
// come from the remapped Tailwind palette in app.css; these only adjust density and surfaces.
import type { ThemeConfig } from 'flowbite-svelte';

export const theme: ThemeConfig = {
	table: { div: 'rounded-lg border border-rule', table: 'text-fg dark:text-fg text-[15px]' },
	tableHead: 'text-[13px] normal-case bg-surface dark:bg-surface border-b border-rule text-muted dark:text-muted',
	tableHeadCell: 'px-3.5 py-2.5 font-semibold',
	tableBodyRow: 'border-rule dark:border-rule',
	tableBodyCell: 'px-3.5 py-2.5 whitespace-normal font-normal align-top',
	card: { base: 'max-w-none shadow-none' },
	dropdown: 'z-50 border border-rule bg-surface shadow-md dark:border-rule dark:bg-surface',
	dropdownItem: {
		base: 'text-fg no-underline hover:bg-gray-100 dark:hover:bg-gray-700',
		active: 'text-accent dark:text-accent no-underline bg-gray-100 dark:bg-gray-700'
	}
};
