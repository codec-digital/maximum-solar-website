<script lang="ts">
	import { page } from '$app/state';
	import PageHero from '$lib/components/site/PageHero.svelte';
	import { ArrowRight, Phone } from '@lucide/svelte';

	const notFound = $derived(page.status === 404);

	const popular = [
		{ name: 'Residential Solar', href: '/residential-solar' },
		{ name: 'Commercial Solar', href: '/commercial-solar' },
		{ name: 'Battery Storage', href: '/battery-storage' },
		{ name: 'Maintenance Plans', href: '/maintenance-plans' },
		{ name: 'Articles', href: '/blog' },
		{ name: 'FAQ', href: '/faq' }
	];
</script>

<svelte:head>
	<title>{notFound ? 'Page not found' : 'Something went wrong'} | Maximum Solar</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="ds overflow-x-clip">
	<PageHero
		compact
		align="center"
		eyebrow={notFound ? 'Error 404' : `Error ${page.status}`}
		lead={notFound
			? "Sorry, we couldn't find the page you're looking for. It may have moved, or the link may be out of date."
			: 'Sorry, something went wrong on our end. Please try again, or get in touch and we can help.'}
	>
		{#snippet title()}
			{#if notFound}Page <span class="ds-text-gold">not found</span>{:else}Something <span
					class="ds-text-gold">went wrong</span
				>{/if}
		{/snippet}
		{#snippet actions()}
			<a href="/" class="ds-btn ds-btn-gold ds-btn-lg">Back to home <ArrowRight class="size-5" /></a>
			<a href="tel:1300457542" class="ds-btn ds-btn-ghost ds-btn-lg"
				><Phone class="size-4" /> 1300 457 542</a
			>
		{/snippet}
	</PageHero>

	<section class="mx-auto max-w-3xl px-6 pb-24 text-center lg:px-10">
		<p class="ds-eyebrow">Popular pages</p>
		<ul class="mt-6 flex flex-wrap justify-center gap-2">
			{#each popular as link (link.href)}
				<li>
					<a href={link.href} class="ds-btn ds-btn-ghost ds-btn-sm">{link.name}</a>
				</li>
			{/each}
		</ul>
	</section>
</div>
