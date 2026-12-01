<script lang="ts">
	import Seo from '$lib/components/SEO.svelte';
	import PageHero from '$lib/components/site/PageHero.svelte';
	import EnquiryForm from '$lib/components/site/EnquiryForm.svelte';
	import OfficeDetails from '$lib/components/site/OfficeDetails.svelte';
	import { reveal } from '$lib/design-system/reveal';
</script>

<Seo
	title="Contact Maximum Solar - Get Your Free Solar Quote in Tasmania"
	description="Book a free solar consultation with Maximum Solar. Expert solar assessments, personalized quotes, and professional advice for your Tasmanian home or business. Contact us today!"
	keywords="contact Maximum Solar, free solar quote Tasmania, solar consultation Hobart, solar assessment, book solar appointment, Maximum Solar contact details"
	type="WebPage"
/>

<div class="ds overflow-x-clip">
	<PageHero
		compact
		eyebrow="Contact"
		lead="Set up an in person consultation to analyse your needs, assess your property and find the right solution for you. You’ll be able to get personalised, direct answers to all of your questions."
	>
		{#snippet title()}Book an <span class="ds-text-gold">appointment</span>{/snippet}
		<p class="mt-6 text-zinc-400 italic">
			Fill out the form below to book an appointment or get in contact with us.
		</p>
	</PageHero>

	<section id="contact-form" class="scroll-mt-24 px-2 pb-3 sm:px-3 sm:pb-4">
		<div class="ds-card mx-auto max-w-7xl p-6 sm:p-10 lg:p-12" use:reveal>
			<EnquiryForm
				formType="General Contact Form"
				submitLabel="Get your free solar quote"
				successTitle="Your request has been received!"
				successMessage="Thank you for your interest. A member of our team will get back to you shortly with more information."
				againLabel="Submit Another Request"
				messagePlaceholder="Tell us about your property and any specific requirements"
			/>
		</div>
	</section>

	<OfficeDetails />
</div>
