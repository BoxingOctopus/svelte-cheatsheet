# svelte-cheatsheet

Cheat sheet site for Svelte 5, SvelteKit 3 and Flowbite Svelte: copyable code samples, diagrams, and live component previews.

Built with SvelteKit, Tailwind CSS 4 and [flowbite-svelte](https://flowbite-svelte.com/), prerendered to static HTML with `@sveltejs/adapter-static`. Follows the system's light or dark setting, with a toggle in the header.

## Develop

Needs Node 22.17 or newer.

```bash
npm install
npm run dev
```

```bash
npm run check   # svelte-check
npm test        # compiles every code sample in src/lib/content
npm run build   # writes ./build (or .vercel/output on Vercel)
```

## Editing the Content

Each page is one Markdown file in `src/lib/content`. The site turns it into cards, tables and diagrams while it builds.

| Write this | To get |
| --- | --- |
| `## Long Title {Short}` | A section. The short label goes in the jump links and the URL hash. |
| `### Title` | A card. Add `{wide}` to span both columns. |
| ` ```svelte Counter.svelte ` | A code sample, with its file name. |
| ` ```diagram ` with a name inside | `src/lib/diagrams/<name>.svelte` |
| ` ```demo ` with a name inside, under a `###` | `src/lib/demos/<name>.svelte`, running, with its source below |
| A table | A reference table. A cell with only code in it copies when clicked. Write a pipe as `\|`. |
| `> [!tip]`, `> [!warn]` or `> [!info]` | A callout |

`npm test` fails if a sample doesn't compile, a line is too long for its card, or a diagram or demo is missing. Headings with "Svelte 4" in them may use the old syntax.

## Layout

- `src/lib/site.ts`: page list, site name and share image
- `src/lib/server/`: Markdown parser and build-time syntax highlighting (Shiki)
- `src/lib/components/`: page pieces, built on Flowbite
- `src/lib/flowbite-theme.ts`: site-wide Flowbite overrides
- `src/app.css`: fonts, colors for light and dark, and one color per part of the stack

## Deploy

Import the repo in Vercel. It detects SvelteKit and needs no settings. The canonical URL and share image use `VERCEL_PROJECT_PRODUCTION_URL`, which Vercel sets for you.

## License

[![CC BY-NC-SA 4.0](static/cc-by-nc-sa.svg)](https://creativecommons.org/licenses/by-nc-sa/4.0/)

| What | License |
| --- | --- |
| Code samples shown on the site: the code blocks in `src/lib/content`, the live demos in `src/lib/demos`, and the samples on the home page | [MIT](LICENSE-MIT) |
| Everything else: text, diagrams, design and the site's own code | [CC BY-NC-SA 4.0](LICENSE) |
| Svelte and Flowbite names and logos | Not covered. They belong to their owners. |

A few samples are adapted from the [Svelte](https://github.com/sveltejs/svelte), [SvelteKit](https://github.com/sveltejs/kit) and [Flowbite Svelte](https://github.com/themesberg/flowbite-svelte) docs, which are also MIT and keep their own copyright.

## Credits

[A Boxing Octopus Creative Project](https://boxingoctop.us). Unofficial, and not affiliated with or endorsed by the Svelte or Flowbite projects. The Svelte logo comes from [sveltejs/branding](https://github.com/sveltejs/branding) and the Flowbite Svelte logo from [themesberg/flowbite-svelte](https://github.com/themesberg/flowbite-svelte).
