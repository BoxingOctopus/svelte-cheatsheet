// The shape of a parsed content page. src/lib/server/sheet.ts builds it from Markdown.
import type { Layer } from './site.ts';

/** `copy` is set when the cell is a single piece of code that a click should copy. */
export interface Cell {
	html: string;
	copy?: string;
}

export interface CodePart {
	kind: 'code';
	code: string;
	lang: string;
	file?: string;
	html: string;
}

export type Part = { kind: 'html'; html: string } | CodePart | { kind: 'demo'; name: string; code: string; html: string };

/** `text` fields hold lower-case searchable text for the filter box. */
export interface Card {
	title: string;
	wide: boolean;
	parts: Part[];
	text: string;
}

export interface Row {
	cells: Cell[];
	text: string;
}

export type Block =
	| { kind: 'html'; html: string; text: string }
	| { kind: 'callout'; tone: 'tip' | 'warn' | 'info'; html: string; text: string }
	| { kind: 'diagram'; name: string }
	| { kind: 'table'; head: string[]; rows: Row[] }
	| { kind: 'cards'; cards: Card[] };

export interface Section {
	id: string;
	title: string;
	/** Label for the jump link; the title unless the heading gives a shorter one. */
	short: string;
	blocks: Block[];
}

export interface Sheet {
	title: string;
	eyebrow: string;
	description: string;
	lede: string;
	layer: Layer;
	sections: Section[];
}
