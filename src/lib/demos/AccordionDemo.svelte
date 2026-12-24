<script lang="ts">
	import { Accordion, AccordionItem } from 'flowbite-svelte';
</script>

<Accordion>
	<AccordionItem headingTag="h3" open>
		{#snippet header()}Can I cancel at any time?{/snippet}
		Yes, from your account page.
	</AccordionItem>
	<AccordionItem headingTag="h3">
		{#snippet header()}Do you offer refunds?{/snippet}
		Within 30 days of buying.
	</AccordionItem>
</Accordion>
