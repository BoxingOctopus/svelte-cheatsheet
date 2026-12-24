---
title: Flowbite Svelte
eyebrow: Flowbite Svelte 1.33, Tailwind CSS 4
description: Flowbite Svelte cheat sheet: setup with Tailwind CSS 4, theming, and live, copyable demos of buttons, forms, modals, drawers, tables and more.
lede: More than 60 ready-made Svelte components, styled with Tailwind CSS. Every preview on this page is the real component running, with the exact code under it.
layer: flowbite
---

## Set Up {Setup}

Start from a SvelteKit project with Tailwind CSS. If you don't have Tailwind yet, run `npx sv add tailwindcss` first.

### Install

The icons are optional.

```bash
npm i -D flowbite-svelte flowbite
npm i -D flowbite-svelte-icons
```

### Stylesheet

`@source` tells Tailwind to look inside the package for class names. Without it, components show up unstyled. The path is relative to this file.

```css src/app.css
@import 'tailwindcss';
@plugin 'flowbite/plugin';
@custom-variant dark (&:where(.dark, .dark *));
@source '../node_modules/flowbite-svelte/dist';

@theme {
	--color-primary-50: #fff5f2;
	--color-primary-100: #fff1ee;
	--color-primary-200: #ffe4de;
	--color-primary-300: #ffd5cc;
	--color-primary-400: #ffbcad;
	--color-primary-500: #fe795d;
	--color-primary-600: #ef562f;
	--color-primary-700: #eb4f27;
	--color-primary-800: #cc4522;
	--color-primary-900: #a5371b;
}
```

### Use a Component

```svelte src/routes/+page.svelte
<script lang="ts">
	import { Button } from 'flowbite-svelte';
	import { ArrowRightOutline } from 'flowbite-svelte-icons';
</script>

<Button href="/docs">
	Read the docs <ArrowRightOutline class="ms-2 size-5" />
</Button>
```

### Dark Mode

`DarkMode` toggles a `dark` class on `<html>` and remembers the choice.

```svelte src/routes/+layout.svelte
<script lang="ts">
	import '../app.css';
	import { DarkMode } from 'flowbite-svelte';
	let { children } = $props();
</script>

<header><DarkMode /></header>
{@render children()}
```

## Styling and Themes {Theming}

There are four places to change how a component looks, from the whole site down to one component. Where two of them disagree, the narrower one wins.

```diagram
ThemeCascade
```

### Theme Provider

A theme changes every matching component inside the provider. A class on the component itself still wins.

```demo
ThemeDemo
```

### Style the Parts Inside

`class` styles the outer element. Use `classes` for the parts inside it.

```svelte
<Modal
	title="Settings"
	class="rounded-none"
	classes={{ header: 'bg-gray-50', footer: 'justify-end' }}
>
	...
</Modal>
```

### Themes in a File

Keys are component names in camelCase. Components with several parts take an object, and simple ones take a string. TypeScript tells you which.

```ts src/lib/theme.ts
import type { ThemeConfig } from 'flowbite-svelte';

export const theme: ThemeConfig = {
	button: { base: 'rounded-full' },
	card: { base: 'max-w-none shadow-none' },
	tableHeadCell: 'px-3 py-2'
};
```

> [!tip] Conflicting Tailwind classes are merged for you, so `class="p-2"` replaces the default padding. If something still won't budge, mark it important with `p-2!`.

## Actions and Status {Actions}

### Buttons

Add `href` and a `Button` becomes a link. The default `type` is `button`, so set `type="submit"` in forms.

```demo
Buttons
```

### Badges and Indicators

```demo
Badges
```

### Alerts

```demo
Alerts
```

### Toasts

```demo
ToastDemo
```

### Progress and Loading

```demo
ProgressDemo
```

## Overlays

`Modal` and `Drawer` use the browser's own `<dialog>` element, which keeps focus inside and closes with Escape.

### Modal with a Form

Buttons in the footer submit the form. `onaction` tells you which one was pressed, and returning `false` keeps the modal open.

```demo
ModalForm
```

### Drawer

```demo
DrawerMenu
```

### Dropdown Menu

```demo
DropdownMenu
```

### Command Palette

It also opens with Ctrl+K or Cmd+K. Change the key with `shortcutKey`.

```demo
PaletteDemo
```

| Prop | On | What it does |
| --- | --- | --- |
| `bind:open` | Modal, Drawer | Open or close it from your code. |
| `bind:isOpen` | Dropdown | The same, for dropdowns. |
| `permanent` | Modal | Remove the close button. Escape and outside clicks don't close it. |
| `outsideclose={false}` | Modal, Drawer | Ignore clicks outside. |
| `modal={false}` | Drawer | Keep the page behind it usable. |
| `placement="right"` | Drawer, Dropdown, Tooltip | Which side it appears on. |

## Forms

### Fields

The components pass other attributes on to the real `<input>`, so `name`, `required` and `autocomplete` work as usual.

```demo
FormFields
```

### Suggestions

Pass `data` to an `Input` to turn it into a combobox.

```svelte
<script lang="ts">
	import { Input } from 'flowbite-svelte';
	let city = $state('');
	const cities = ['Lisbon', 'London', 'Lyon', 'Oslo'];
</script>

<Input data={cities} bind:value={city} maxSuggestions={3} />
```

### Dates and Files

```svelte
<script lang="ts">
	import { Datepicker, Fileupload } from 'flowbite-svelte';
	let from = $state<Date>();
	let to = $state<Date>();
	let files = $state<FileList | null>(null);
</script>

<Datepicker range bind:rangeFrom={from} bind:rangeTo={to} />
<Fileupload bind:files multiple clearable />
```

| Component | Use it for |
| --- | --- |
| `Input` | Text, email, password, number. Has `left` and `right` snippets. |
| `Textarea` | Longer text. |
| `Select` | One choice from a list, given as `items`. |
| `MultiSelect` | Several choices from a list. |
| `Checkbox` | A yes or no, or several from a group. |
| `Radio` | One choice from a few. Share the choice with `bind:group`. |
| `Toggle` | A setting that applies right away. |
| `Range` | A number on a slider. |
| `Search` | A search box with its icon built in. |
| `FloatingLabelInput` | A field whose label moves up when you type. |
| `Datepicker` | One date, or a range. |
| `Timepicker` | A time. |
| `Fileupload` | File picker. |
| `Dropzone` | Drag and drop files. |
| `Tags` | Free-form tags. |
| `Label` | The label. Connect it with `for`. |
| `Helper` | Hint or error text under a field. |

## Showing Content {Content}

### Table

```demo
TableDemo
```

### Tabs

```demo
TabsDemo
```

### Accordion

One item is open at a time. Add `multiple` to allow more.

```demo
AccordionDemo
```

### Pagination

```demo
PaginationDemo
```

### Card

```svelte
<script lang="ts">
	import { Button, Card } from 'flowbite-svelte';
</script>

<Card img="/cover.webp" class="p-6">
	<h3 class="mb-2 text-xl font-semibold">Field notes</h3>
	<p class="mb-4">Everything we learned this year.</p>
	<Button href="/notes" class="w-fit">Read more</Button>
</Card>
```

## Page Layout {Layout}

### Navbar

`activeUrl` highlights the current page. The menu collapses behind `NavHamburger` on small screens.

```svelte src/routes/+layout.svelte
<script lang="ts">
	import {
		Navbar, NavBrand, NavHamburger, NavLi, NavUl
	} from 'flowbite-svelte';
	import { page } from '$app/state';
</script>

<Navbar>
	<NavBrand href="/">Acme</NavBrand>
	<NavHamburger />
	<NavUl activeUrl={page.url.pathname}>
		<NavLi href="/">Home</NavLi>
		<NavLi href="/pricing">Pricing</NavLi>
	</NavUl>
</Navbar>
```

### Sidebar

`uiHelpers` holds the open and closed state for you.

```svelte src/routes/(app)/+layout.svelte
<script lang="ts">
	import {
		Sidebar, SidebarButton, SidebarGroup, SidebarItem, uiHelpers
	} from 'flowbite-svelte';
	import { page } from '$app/state';

	let { children } = $props();
	const sidebar = uiHelpers();
</script>

<SidebarButton onclick={sidebar.toggle} />
<Sidebar
	isOpen={sidebar.isOpen}
	closeSidebar={sidebar.close}
	activeUrl={page.url.pathname}
>
	<SidebarGroup>
		<SidebarItem label="Dashboard" href="/dashboard" />
		<SidebarItem label="Orders" href="/orders" />
	</SidebarGroup>
</Sidebar>

<main class="p-4 md:ms-64">{@render children()}</main>
```

| Looking for | Components |
| --- | --- |
| Navigation | `Navbar`, `Sidebar`, `BottomNav`, `Breadcrumb`, `MegaMenu`, `SpeedDial`, `ScrollSpy` |
| Steps and history | `Stepper`, `StepIndicator`, `Timeline`, `Activity` |
| People and media | `Avatar`, `Carousel`, `Gallery`, `Video`, `DeviceMockup`, `Rating` |
| Hints | `Tooltip`, `Popover`, `Tour`, `Kbd`, `Banner` |
| Text | `Heading`, `P`, `A`, `Blockquote`, `List`, `Hr`, `Mark` |
| Large lists and panes | `VirtualList`, `VirtualMasonry`, `SplitPane`, `KanbanBoard` |
| Separate packages | `@flowbite-svelte-plugins/chart`, `@flowbite-svelte-plugins/datatable`, `@flowbite-svelte-plugins/texteditor` |

## When It Looks Wrong {Fixes}

| Symptom | Try |
| --- | --- |
| Components have no styles | Check the `@source` path in your CSS. It has to reach `node_modules/flowbite-svelte/dist`. |
| Buttons have no color | Define all the `--color-primary-*` steps in `@theme`. |
| Dark styles never appear | Add the `@custom-variant dark` line, and check that `<html>` gets the `dark` class. |
| A button in a form does nothing | Add `type="submit"`. |
| A dropdown opens from the wrong element | Put the trigger directly before it, in the same parent, or set `triggeredBy="#id"`. |
| A class you add has no effect | You may be styling the wrong part. Try `classes`, then the `!` suffix. |
