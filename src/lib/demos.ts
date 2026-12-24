// Live demos by file name, so content/*.md can refer to them with a ```demo block.
import type { Component } from 'svelte';

const files = import.meta.glob<Component>('./demos/*.svelte', { import: 'default', eager: true });

export const demos: Record<string, Component> = Object.fromEntries(
	Object.entries(files).map(([path, component]) => [path.slice('./demos/'.length, -'.svelte'.length), component])
);
