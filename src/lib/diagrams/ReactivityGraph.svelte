<script lang="ts">
	// A small shop total. The buttons change real state, and the graph shows what had to re-run.
	import { Button } from 'flowbite-svelte';
	import ArrowHead from '#lib/components/ArrowHead.svelte';

	const id = $props.id();

	let price = $state(12);
	let quantity = $state(2);
	let note = $state('Gift');

	const subtotal = $derived(price * quantity);
	const shipping = $derived(subtotal >= 50 ? 0 : 5);
	const total = $derived(subtotal + shipping);

	type Name = 'price' | 'quantity' | 'note' | 'subtotal' | 'shipping' | 'total' | 'pNote' | 'pShipping' | 'pTotal';
	let changed = $state.raw<Name[]>([]);
	let checked = $state.raw<Name[]>([]);
	let story = $state('Nothing has changed yet.');

	function change(what: 'price' | 'quantity' | 'note', apply: () => void) {
		const before = { subtotal, shipping, total };
		apply();
		if (what === 'note') {
			changed = ['note', 'pNote'];
			checked = [];
			story = 'Only the note’s own paragraph updated. The sums never ran.';
			return;
		}
		const now: Name[] = [what];
		const same: Name[] = [];
		(subtotal !== before.subtotal ? now : same).push('subtotal');
		(shipping !== before.shipping ? now : same).push('shipping');
		(total !== before.total ? now : same).push('total');
		if (shipping !== before.shipping) now.push('pShipping');
		if (total !== before.total) now.push('pTotal');
		changed = now;
		checked = same;
		story =
			shipping === before.shipping
				? 'Shipping recalculated and came out the same, so its paragraph was left alone.'
				: `Shipping is now ${shipping ? `$${shipping}` : 'free'}, so its paragraph updated too.`;
	}

	const nodes = $derived([
		{ name: 'price', label: 'price', value: `$${price}`, kind: '$state', x: 10, y: 20 },
		{ name: 'quantity', label: 'quantity', value: quantity, kind: '$state', x: 10, y: 110 },
		{ name: 'note', label: 'note', value: note, kind: '$state', x: 10, y: 235 },
		{ name: 'subtotal', label: 'subtotal', value: `$${subtotal}`, kind: '$derived', x: 230, y: 65 },
		{ name: 'shipping', label: 'shipping', value: shipping ? `$${shipping}` : 'free', kind: '$derived', x: 450, y: 20 },
		{ name: 'total', label: 'total', value: `$${total}`, kind: '$derived', x: 450, y: 130 },
		{ name: 'pShipping', label: '<p>', value: `Shipping: ${shipping ? `$${shipping}` : 'free'}`, kind: 'page', x: 670, y: 20 },
		{ name: 'pTotal', label: '<p>', value: `Total: $${total}`, kind: 'page', x: 670, y: 130 },
		{ name: 'pNote', label: '<p>', value: `Note: ${note}`, kind: 'page', x: 670, y: 235 }
	] as { name: Name; label: string; value: string | number; kind: string; x: number; y: number }[]);

	const edges: [Name, string][] = [
		['price', 'M180 50 C 205 50, 205 88, 226 88'],
		['quantity', 'M180 140 C 205 140, 205 102, 226 102'],
		['subtotal', 'M400 88 C 425 88, 425 50, 446 50'],
		['subtotal', 'M400 102 C 425 102, 425 160, 446 160'],
		['shipping', 'M535 80 V 126'],
		['shipping', 'M620 50 H 666'],
		['total', 'M620 160 H 666'],
		['note', 'M180 265 H 666']
	];
</script>

<figure class="diagram">
	<div class="mb-4 flex flex-wrap gap-2">
		<Button size="sm" onclick={() => change('quantity', () => (quantity = quantity >= 6 ? 1 : quantity + 1))}>Change quantity</Button>
		<Button size="sm" color="alternative" onclick={() => change('price', () => (price = price >= 30 ? 8 : price + 6))}>Change price</Button>
		<Button size="sm" color="alternative" onclick={() => change('note', () => (note = note === 'Gift' ? 'Urgent' : 'Gift'))}>Change note</Button>
	</div>
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<div class="canvas" tabindex="0" role="group" aria-label="Diagram: which values depend on which">
		<svg viewBox="0 0 860 310" style="min-width: 720px" role="img" aria-label="Price and quantity feed subtotal. Subtotal feeds shipping and total. Shipping also feeds total. Shipping, total and note each feed one paragraph on the page.">
			<ArrowHead {id} />
			{#each edges as [from, d] (d)}
				<path class={['edge', { hot: changed.includes(from) }]} {d} marker-end="url(#{id})" />
			{/each}
			{#each nodes as node (node.name)}
				<g class={{ hot: changed.includes(node.name), same: checked.includes(node.name) }}>
					<rect class="box" x={node.x} y={node.y} width={node.kind === 'page' ? 180 : 170} height="60" rx="6" />
					<text class="mono" x={node.x + 12} y={node.y + 24} font-size="14">{node.label}</text>
					<text class="sub" x={node.x + (node.kind === 'page' ? 168 : 158)} y={node.y + 24} font-size="12.5" text-anchor="end">{node.kind}</text>
					<text class="strong" x={node.x + 12} y={node.y + 47} font-size="15">{node.value}</text>
				</g>
			{/each}
		</svg>
	</div>
	<ul class="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[14px]">
		<li><span class="key hot"></span>Changed</li>
		<li><span class="key same"></span>Recalculated, same result</li>
		<li><span class="key"></span>Not touched</li>
	</ul>
	<figcaption aria-live="polite">{story} Shipping is free from $50.</figcaption>
</figure>

<style>
	svg .box { transition: stroke 0.2s, fill 0.2s; }
	svg .hot .box { stroke: var(--svelte); stroke-width: 3; fill: color-mix(in srgb, var(--svelte) 14%, var(--surface)); }
	svg .same .box { stroke: var(--muted); stroke-width: 2.5; stroke-dasharray: 6 4; }
	svg .edge.hot { stroke: var(--svelte); stroke-width: 2.6; }
	.key { display: inline-block; width: 18px; height: 12px; margin-right: 7px; border: 1.5px solid var(--rule); border-radius: 3px; background: var(--bg); }
	.key.hot { border: 2.5px solid var(--svelte); }
	.key.same { border: 2px dashed var(--muted); }
</style>
