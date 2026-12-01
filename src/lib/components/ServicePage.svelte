<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import PageHero from '$lib/components/site/PageHero.svelte';
	import StatCards from '$lib/components/site/StatCards.svelte';
	import ContentSections from '$lib/components/site/ContentSections.svelte';
	import FaqSection from '$lib/components/site/FaqSection.svelte';
	import EnquirySection from '$lib/components/site/EnquirySection.svelte';
	import { ArrowRight } from '@lucide/svelte';
	import type { ServicePage } from '$lib/data/servicePages';
	import batteryHero from '$lib/assets/images/services/battery-storage.jpg?enhanced';
	import farmHero from '$lib/assets/images/services/farm-solar.jpg?enhanced';
	import offGridHero from '$lib/assets/images/services/off-grid-solar.jpg?enhanced';
	import evChargingHero from '$lib/assets/images/services/ev-charging.jpg?enhanced';
	import rebatesHero from '$lib/assets/images/why-solar.jpg?enhanced';
	import maintenanceHero from '$lib/assets/images/why-solar-2.jpg?enhanced';

	let { page }: { page: ServicePage } = $props();

	// Per-service hero imagery, keyed by route slug.
	const heroImages: Record<string, typeof batteryHero> = {
		'battery-storage': batteryHero,
		'farm-solar-tasmania': farmHero,
		'off-grid-solar-tasmania': offGridHero,
		'ev-charging-solar': evChargingHero,
		'solar-rebates-tasmania': rebatesHero,
		'solar-maintenance': maintenanceHero
	};
	const heroImage = $derived(heroImages[page.slug] ?? rebatesHero);

	function scrollTo(e: MouseEvent, id: string) {
		e.preventDefault();
		document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
	}
</script>

<SEO title={page.titleTag} description={page.metaDescription} type="WebPage" faq={page.faqItems} />

<div class="ds overflow-x-clip">
	<PageHero
		eyebrow="Solar services · Tasmania"
		image={heroImage}
		imageAlt={page.h1}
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

	<FaqSection items={page.faqItems} subtitle="Answers to the questions we hear most." />

	<EnquirySection
		titleLead="Ready to"
		titleGold="get started?"
		intro="Tell us what you need and our Tasmanian team will be in touch."
		formType="Service Enquiry - {page.shortName}"
		successMessage="Thank you for getting in touch. A member of our team will contact you shortly to discuss {page.shortName} for your property."
	/>
</div>
