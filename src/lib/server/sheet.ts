// Turns src/lib/content/*.md into the data the <Sheet> component renders. The format is ordinary
// Markdown with a few conventions, described in the README under "Editing the Content".
import { error } from '@sveltejs/kit';
import { Marked, type Token, type Tokens } from 'marked';
import type { Block, Card, Cell, Section, Sheet } from '#lib/sheet.ts';
import type { Layer } from '#lib/site.ts';
import { highlight } from './highlight.ts';

const files = import.meta.glob<string>('../content/*.md', { query: '?raw', import: 'default', eager: true });
const demos = import.meta.glob<string>('../demos/*.svelte', { query: '?raw', import: 'default', eager: true });

const marked = new Marked();

const slug = (s: string) =>
	s
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');

/** Lower-case text of some HTML, for the filter box. */
const plain = (html: string) =>
	html
		.replace(/<[^>]+>/g, '')
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'")
		.replace(/&amp;/g, '&')
		.toLowerCase();

const inline = (tokens: Token[]) => marked.parser([{ type: 'text', raw: '', text: '', tokens } as Tokens.Text]);

function cell(tokens: Token[]): Cell {
	const [only] = tokens;
	const html = inline(tokens);
	// A cell that is a single `code` span can be copied with a click.
	return { html, copy: tokens.length === 1 && only.type === 'codespan' ? unescape(only.text) : undefined };
}

const unescape = (s: string) =>
	s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');

function frontmatter(source: string): [Record<string, string>, string] {
	const match = /^---\n([\s\S]*?)\n---\n/.exec(source);
	if (!match) return [{}, source];
	const meta = Object.fromEntries(
		match[1].split('\n').map((line) => {
			const at = line.indexOf(':');
			return [line.slice(0, at).trim(), line.slice(at + 1).trim()];
		})
	);
	return [meta, source.slice(match[0].length)];
}

export function loadSheet(name: string): Sheet {
	const source = files[`../content/${name}.md`];
	if (!source) error(404, `No content file called ${name}.md`);

	const [meta, body] = frontmatter(source);
	const sections: Section[] = [];
	let section: Section | undefined;
	let card: Card | undefined;

	const add = (block: Block) => {
		if (!section) throw new Error(`${name}.md: content before the first "## " heading`);
		card = undefined;
		section.blocks.push(block);
	};

	const addCard = (next: Card) => {
		const last = section?.blocks.at(-1);
		if (last?.kind === 'cards') last.cards.push(next);
		else add({ kind: 'cards', cards: [next] });
		card = next;
	};

	for (const token of marked.lexer(body)) {
		if (token.type === 'space') continue;

		if (token.type === 'heading' && token.depth === 2) {
			const [, title, short] = /^(.*?)(?:\s*\{(.+)\})?$/.exec(token.text)!;
			section = { id: slug(short ?? title), title, short: short ?? title, blocks: [] };
			sections.push(section);
			card = undefined;
			continue;
		}

		if (token.type === 'heading' && token.depth === 3) {
			const wide = token.text.endsWith('{wide}');
			const title = inline(marked.Lexer.lexInline(token.text.replace(/\s*\{wide\}$/, '')));
			addCard({ title, wide, parts: [], text: plain(title) });
			continue;
		}

		if (token.type === 'code') {
			const [lang, file] = (token.lang ?? '').split(/\s+/);
			if (lang === 'diagram') {
				add({ kind: 'diagram', name: token.text.trim() });
				continue;
			}
			if (lang === 'demo') {
				const demo = token.text.trim();
				const code = demos[`../demos/${demo}.svelte`]?.trim();
				if (!code) throw new Error(`${name}.md: no demo called ${demo}`);
				if (!card) throw new Error(`${name}.md: demo ${demo} needs a "### " heading`);
				card.parts.push({ kind: 'demo', name: demo, code, html: highlight(code, 'svelte') });
				card.text += ` ${code.toLowerCase()}`;
				continue;
			}
			const part = { kind: 'code' as const, code: token.text, lang, file, html: highlight(token.text, lang) };
			if (!card) throw new Error(`${name}.md: code sample needs a "### " heading: ${token.text.slice(0, 40)}`);
			card.parts.push(part);
			card.text += ` ${file ?? ''} ${token.text.toLowerCase()}`;
			continue;
		}

		if (token.type === 'table') {
			const { header, rows } = token as Tokens.Table;
			add({
				kind: 'table',
				head: header.map((h) => inline(h.tokens)),
				rows: rows.map((row) => {
					const cells = row.map((c) => cell(c.tokens));
					return { cells, text: plain(cells.map((c) => c.html).join(' ')) };
				})
			});
			continue;
		}

		if (token.type === 'blockquote') {
			const [, tone = 'tip', text] = /^(?:\[!(\w+)\]\s*)?([\s\S]*)$/.exec(token.text)!;
			const html = marked.parse(text) as string;
			add({ kind: 'callout', tone: tone as 'tip' | 'warn' | 'info', html, text: plain(html) });
			continue;
		}

		const html = marked.parser([token]);
		if (card) {
			card.parts.push({ kind: 'html', html });
			card.text += ` ${plain(html)}`;
		} else {
			add({ kind: 'html', html, text: plain(html) });
		}
	}

	return {
		title: meta.title,
		eyebrow: meta.eyebrow,
		description: meta.description,
		lede: marked.parseInline(meta.lede ?? '') as string,
		layer: meta.layer as Layer,
		sections
	};
}
