// Build-time syntax highlighting with Shiki. Runs only while prerendering, so none of it ships
// to the browser. Tokens become short classes (tk-k, tk-s, ...) and app.css supplies the colours,
// which is how one block of HTML works in both light and dark mode.
import { createHighlighter, type ThemeRegistration } from 'shiki';

// Each placeholder colour stands for one token class.
const scopes: Record<string, [string, string[]]> = {
	'#000001': ['c', ['comment', 'punctuation.definition.comment']],
	'#000002': ['k', ['keyword', 'storage', 'keyword.control', 'keyword.other', 'support.type.property-name.css']],
	'#000003': ['s', ['string', 'string.quoted', 'punctuation.definition.string', 'constant.other.symbol']],
	'#000004': ['f', ['entity.name.function', 'support.function', 'meta.function-call entity.name.function']],
	'#000005': ['n', ['constant.numeric', 'constant.language', 'support.constant', 'keyword.other.unit']],
	'#000006': ['t', ['entity.name.tag', 'support.class.component', 'entity.name.type', 'support.type.primitive']],
	'#000007': ['a', ['entity.other.attribute-name', 'support.type.property-name.json', 'support.type.property-name']],
	'#000008': ['p', ['punctuation', 'meta.brace', 'keyword.operator']]
};

const theme: ThemeRegistration = {
	name: 'sheet',
	type: 'light',
	colors: { 'editor.foreground': '#000000', 'editor.background': '#ffffff' },
	settings: [
		{ settings: { foreground: '#000000', background: '#ffffff' } },
		...Object.entries(scopes).map(([foreground, [, scope]]) => ({ scope, settings: { foreground } }))
	]
};

const langs = ['svelte', 'typescript', 'javascript', 'css', 'html', 'bash', 'json', 'yaml'];
const shiki = await createHighlighter({ themes: [theme], langs });

const aliases: Record<string, string> = { ts: 'typescript', js: 'javascript', sh: 'bash' };
const rune = /^\$(state|derived|effect|props|bindable|inspect|host)\b/;

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function highlight(code: string, lang: string): string {
	const resolved = aliases[lang] ?? lang;
	if (!langs.includes(resolved)) return escape(code);

	const { tokens } = shiki.codeToTokens(code, { lang: resolved as 'typescript', theme: 'sheet' });
	return tokens
		.map((line) =>
			line
				.map(({ content, color }) => {
					const cls = rune.test(content.trim()) ? 'r' : scopes[color ?? '']?.[0];
					return cls ? `<span class="tk-${cls}">${escape(content)}</span>` : escape(content);
				})
				.join('')
		)
		.join('\n');
}
