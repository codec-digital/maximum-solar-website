<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import PageHero from '$lib/components/site/PageHero.svelte';
	import StatCards from '$lib/components/site/StatCards.svelte';
	import ContentSections from '$lib/components/site/ContentSections.svelte';
	import FaqSection from '$lib/components/site/FaqSection.svelte';
	import EnquirySection from '$lib/components/site/EnquirySection.svelte';
	import { ArrowRight } from '@lucide/svelte';
	import type { LocationPage } from '$lib/data/locationPages';
	import launcestonHero from '$lib/assets/images/locations/launceston.jpg?enhanced';
	import devonportHero from '$lib/assets/images/locations/devonport.jpg?enhanced';
	import burnieHero from '$lib/assets/images/locations/burnie.jpg?enhanced';
	import huonValleyHero from '$lib/assets/images/locations/huon-valley.jpg?enhanced';
	import sorellHero from '$lib/assets/images/locations/sorell.jpg?enhanced';
	import kingboroughHero from '$lib/assets/images/locations/kingborough.jpg?enhanced';

	let { page }: { page: LocationPage } = $props();

	// Per-location hero imagery, keyed by route slug.
	const heroImages: Record<string, typeof launcestonHero> = {
		'solar-launceston': launcestonHero,
		'solar-devonport': devonportHero,
		'solar-burnie': burnieHero,
		'solar-huon-valley': huonValleyHero,
		'solar-sorell-midlands': sorellHero,
		'solar-kingborough': kingboroughHero
	};
	const heroImage = $derived(heroImages[page.slug] ?? launcestonHero);

	// Region label used in copy and the enquiry tag, e.g. "Launceston".
	const region = $derived(page.h1.replace(/^Solar Panel Installation in (the )?/i, ''));

	function scrollTo(e: MouseEvent, id: string) {
		e.preventDefault();
		document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
	}
</script>

<SEO title={page.titleTag} description={page.metaDescription} type="WebPage" faq={page.faqItems} />

<div class="ds overflow-x-clip">
	<PageHero
		eyebrow="Maximum Solar · Tasmania"
		image={heroImage}
		imageAlt="Solar panel installation in {region}, Tasmania"
		lead={page.metaDescription}
		titleSize="h1"
		overlap
	>
		{#snippet title()}{page.h1}{/snippet}
		{#snippet actions()}
			<a
				href="#contact-form"
				onclick={(e) => scrollTo(e, 'contact-form')}
				class="ds-btn ds-btn-gold ds-btn-lg">Get a free quote <ArrowRight class="size-5" /></a
			>
			<a href="#faq" onclick={(e) => scrollTo(e, 'faq')} class="ds-btn ds-btn-ghost ds-btn-lg"
				>Read FAQs</a
			>
		{/snippet}
	</PageHero>

	<StatCards />

	<div class="pt-8">
		<ContentSections sections={page.sections} />
	</div>

	<FaqSection
		items={page.faqItems}
		subtitle="Everything you need to know about going solar in {region}."
	/>

	<EnquirySection
		titleLead="Ready to go solar in"
		titleGold="{region}?"
		intro="Tell us about your {region} home and our local team will be in touch."
		formType="Solar Enquiry - {region}"
		successMessage="Thank you for getting in touch. A member of our team will contact you shortly to discuss your solar options in {region}."
	/>
</div>
