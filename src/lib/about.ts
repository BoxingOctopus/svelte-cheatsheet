// The "what and why" section on the home page. Trusted, hand-written HTML.
export const about = {
	title: 'What Is This Stack, and Why Use It?',
	what: 'Svelte is a way to write user interfaces: you write components, and a compiler turns them into small, direct JavaScript. SvelteKit builds a whole app around them, with routes, data loading and a server. Flowbite Svelte adds ready-made components, styled with Tailwind CSS.',
	why: [
		'<strong>It reads like HTML.</strong> A component is markup, a script and some styles, plus a few extras. The styles stay in their component.',
		'<strong>Less to write, less to send.</strong> The compiler does work ahead of time that other frameworks do in the visitor’s browser.',
		'<strong>One project, front and back.</strong> Each page can be built ahead, rendered on a server or run in the browser. Deploy to Node, Vercel, Cloudflare or plain files.',
		'<strong>No blank page.</strong> Flowbite gives you modals, menus, tables and forms on day one, in light and dark.'
	],
	not: [
		'<strong>You need React’s crowd.</strong> React has more libraries, more answers and more job ads. See <a href="https://next.cheatsheets.boxingoctopus.io">Next.js</a>.',
		'<strong>The page hardly moves.</strong> A blog or a brochure is happy as plain HTML, or with a static site tool such as Astro.',
		'<strong>You have your own design system.</strong> Keep Svelte and SvelteKit, and leave out Flowbite.'
	]
};
