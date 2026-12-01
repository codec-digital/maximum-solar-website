<script lang="ts">
	import { page } from '$app/state';
	import Footer from '$lib/components/Footer.svelte';
	import Navigation from '$lib/components/Navigation.svelte';
	import '../app.css';
	import { organizationJsonLd } from '$lib/seo/organization';

	let { children } = $props();

	// Routes in the (lab) group (e.g. /design-test) bring their own nav and footer.
	const isLab = $derived(page.route.id?.startsWith('/(lab)') ?? false);
</script>

<svelte:head>
	<!-- Site-wide Organization + LocalBusiness structured data -->
	{@html organizationJsonLd}
</svelte:head>

{#if isLab}
	{@render children()}
{:else}
	<Navigation />
	{@render children()}
	<Footer />
{/if}
