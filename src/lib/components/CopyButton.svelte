<script lang="ts">
	import { Copy, Check } from '@lucide/svelte';
	import { copyText } from '#lib/copy.ts';

	let { code, label }: { code: string; label: string } = $props();
	let button = $state<HTMLButtonElement>();
	let copied = $state(false);

	async function copy() {
		if (await copyText(code, button?.closest('.card')?.querySelector('.code'))) {
			copied = true;
			setTimeout(() => (copied = false), 1200);
		}
	}
</script>

<button bind:this={button} type="button" class="copy" onclick={copy} aria-label={copied ? 'Copied' : `Copy ${label}`}>
	{#if copied}<Check size={15} aria-hidden="true" /> Copied{:else}<Copy size={15} aria-hidden="true" /> Copy{/if}
</button>
