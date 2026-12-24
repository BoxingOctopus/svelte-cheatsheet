<script lang="ts">
	import { Button, Toast, ToastContainer } from 'flowbite-svelte';

	let nextId = 0;
	let toasts = $state<{ id: number; text: string }[]>([]);

	function notify(text: string) {
		const id = nextId++;
		toasts.push({ id, text });
		setTimeout(() => {
			toasts = toasts.filter((toast) => toast.id !== id);
		}, 3000);
	}
</script>

<Button onclick={() => notify('Link copied')}>Show a toast</Button>

<ToastContainer position="bottom-right">
	{#each toasts as toast (toast.id)}
		<Toast color="green">{toast.text}</Toast>
	{/each}
</ToastContainer>
