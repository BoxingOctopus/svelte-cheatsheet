<script lang="ts">
	// A code sample inside a `.card`, with its file name and a copy button. `html` is highlighted at build time.
	import CopyButton from './CopyButton.svelte';

	interface Props {
		code: string;
		html: string;
		lang: string;
		file?: string;
		/** False when the card's own heading already has the copy button. */
		bar?: boolean;
	}
	let { code, html, lang, file, bar = true }: Props = $props();
</script>

{#if bar}
	<div class="card-head">
		<span class="file">{file ?? lang}</span>
		<CopyButton {code} label={file ?? 'code'} />
	</div>
{/if}
<!-- Focusable, so keyboard users can scroll long lines. -->
<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<pre class="code" tabindex="0"><code>{@html html}</code></pre>
