<script lang="ts">
	import { page } from '$app/state';
	import Footer from '$lib/components/Footer.svelte';
	import Navigation from '$lib/components/Navigation.svelte';
	import '../app.css';

	let { children } = $props();

	// Routes in the (lab) group (e.g. /design-test) bring their own nav and footer.
	const isLab = $derived(page.route.id?.startsWith('/(lab)') ?? false);
</script>

{#if isLab}
	{@render children()}
{:else}
	<Navigation />
	{@render children()}
	<Footer />
{/if}
