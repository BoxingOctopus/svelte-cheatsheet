<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
</script>

<div class="wrap grid gap-4 py-20">
	<h1>{page.status}</h1>
	<p>{page.error?.message}. <a href={resolve('/')}>Go to the overview</a>.</p>
</div>
