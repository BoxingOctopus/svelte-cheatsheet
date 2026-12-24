<script lang="ts">
	import {
		Button, ThemeProvider, type ThemeConfig
	} from 'flowbite-svelte';

	const theme: ThemeConfig = {
		button: { base: 'rounded-none uppercase tracking-wide' }
	};
</script>

<div class="flex flex-wrap items-center gap-3">
	<Button>Default</Button>
	<ThemeProvider {theme}>
		<Button>From theme</Button>
		<Button class="rounded-full">Class wins</Button>
	</ThemeProvider>
</div>
