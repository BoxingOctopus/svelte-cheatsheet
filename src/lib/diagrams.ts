// Diagrams by file name, so content/*.md can refer to them with a ```diagram block.
import type { Component } from 'svelte';

const files = import.meta.glob<Component>('./diagrams/*.svelte', { import: 'default', eager: true });

export const diagrams: Record<string, Component> = Object.fromEntries(
	Object.entries(files).map(([path, component]) => [path.slice('./diagrams/'.length, -'.svelte'.length), component])
);
