<script lang="ts">
	// A code sample with its file name and a copy button. `html` is highlighted at build time.
	import { Button } from 'flowbite-svelte';
	import { Copy, Check } from '@lucide/svelte';
	import { copyText } from '#lib/copy.ts';

	let { code, html, lang, file }: { code: string; html: string; lang: string; file?: string } = $props();

	let pre = $state<HTMLPreElement>();
	let copied = $state(false);

	async function copy() {
		if (await copyText(code, pre)) {
			copied = true;
			setTimeout(() => (copied = false), 1200);
		}
	}
</script>

<div class="min-w-0 bg-code">
	<div class="flex items-center justify-between gap-3 border-y border-rule py-1 pr-1.5 pl-3.5 font-mono text-[12px] text-muted">
		<span class="min-w-0 truncate">{file ?? lang}</span>
		<Button color="alternative" size="xs" class="shrink-0 gap-1.5 border-0 bg-transparent px-2 py-1 font-sans dark:bg-transparent" onclick={copy} aria-label="Copy {file ?? 'code'}">
			{#if copied}<Check size={14} aria-hidden="true" /> Copied{:else}<Copy size={14} aria-hidden="true" /> Copy{/if}
		</Button>
	</div>
	<!-- Focusable, so keyboard users can scroll long lines. -->
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<pre bind:this={pre} tabindex="0" class="m-0 overflow-x-auto px-3.5 py-3 text-[13px] leading-[1.6]"><code class="font-mono text-[13px]">{@html html}</code></pre>
</div>
