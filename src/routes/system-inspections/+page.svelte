<script lang="ts">
	import Seo from '$lib/components/SEO.svelte';
	import PageHero from '$lib/components/site/PageHero.svelte';
	import SectionHeader from '$lib/components/site/SectionHeader.svelte';
	import OfferPanel from '$lib/components/site/OfferPanel.svelte';
	import FaqSection from '$lib/components/site/FaqSection.svelte';
	import EnquirySection from '$lib/components/site/EnquirySection.svelte';
	import { reveal, stagger } from '$lib/design-system/reveal';
	import { ArrowRight, Award, CheckCircle2, Clock, FileText, Search, Shield } from '@lucide/svelte';

	import heroImage from '$lib/assets/images/system-inspections.jpg?enhanced';
	import offerImage from '$lib/assets/images/system-inspections-2.jpg?enhanced';

	const stats = [
		{
			value: 'Catch Problems Early',
			label: 'Identify wear, corrosion, or faults before they escalate into costly repairs.'
		},
		{
			value: 'Maintain Peak Performance',
			label: 'Ensure your system is generating as much clean energy as possible.'
		},
		{
			value: 'Protect Your Warranty',
			label: 'Many manufacturers and insurers require regular professional inspections.'
		},
		{
			value: 'Stay Safe',
			label: 'Prevent electrical hazards and ensure compliance with all Australian standards.'
		}
	];

	const features = [
		{
			icon: Search,
			title: 'Thorough Visual & Technical Assessments',
			body: 'Our team examines every component of your solar system, including panels, inverters, isolators, mounting structures, cabling, and safety switches. We look for damage, corrosion, loose fittings, and signs of animal interference.'
		},
		{
			icon: CheckCircle2,
			title: 'Performance Testing',
			body: "Using advanced diagnostic tools, we measure your system's output and compare it to manufacturer and site-specific benchmarks. This helps us spot hidden faults or underperformance."
		},
		{
			icon: Shield,
			title: 'Safety & Compliance Checks',
			body: 'We ensure your system meets all Tasmanian and Australian electrical safety regulations, including AS/NZS 5033 and Solar Accreditation Australia guidelines.'
		},
		{
			icon: FileText,
			title: 'Detailed Reporting',
			body: "After the inspection, you'll receive a comprehensive report including photos, test results, and a clear summary of any issues found. Our report also includes tailored recommendations for maintenance, repairs, or upgrades."
		},
		{
			icon: Award,
			title: 'Actionable Advice',
			body: "If we find any issues, we'll provide a transparent quote and explain your options. Your inspection fee is fully waived if you choose to upgrade your system with Maximum Solar."
		}
	];

	const inclusions = [
		'Comprehensive system assessment',
		'Detailed performance testing',
		'Safety & compliance verification',
		'Comprehensive written report'
	];

	const faqs = [
		{
			question: 'What does a system integrity inspection include?',
			answer:
				'Our inspection covers all major components: solar panels, inverters, cabling, mounting hardware, isolators, safety switches, and electrical connections. We check for physical damage, corrosion, loose or faulty wiring, shading issues, and animal or weather-related damage. We also test system output and safety devices.'
		},
		{
			question: 'Who will carry out my inspection?',
			answer:
				"All Maximum Solar inspections are performed by Solar Accreditation Australia-accredited electricians with extensive experience in Tasmania's solar industry. Our team is fully licensed, insured, and up-to-date with the latest standards."
		},
		{
			question: 'How long does the inspection take?',
			answer:
				"Most inspections take between 1 and 2 hours, depending on system size and accessibility. We'll always work around your schedule."
		},
		{
			question: 'Will I receive a report?',
			answer:
				"Absolutely. You'll get a detailed, easy-to-understand report with photos, test results, and clear recommendations. We're happy to walk you through the findings and answer any questions."
		},
		{
			question: 'What happens if you find a problem?',
			answer:
				"We'll explain the issue, outline your options, and provide a transparent quote for repairs or upgrades. If you choose to upgrade with us, your inspection fee is waived."
		},
		{
			question: 'How often should I have my system inspected?',
			answer:
				'Annual inspections are strongly recommended, especially for older systems or after extreme weather events. Regular checks help maintain your warranty and insurance coverage.'
		},
		{
			question: 'Can you help with insurance or warranty claims?',
			answer:
				'Yes, our reports are suitable for most insurance and warranty claims. We can also liaise with your provider if needed.'
		},
		{
			question: 'Is the inspection mandatory?',
			answer:
				'While not always mandatory, many insurers and manufacturers require annual inspections for coverage. Regular checks also protect your investment and safety.'
		}
	];

	function scrollTo(e: MouseEvent, id: string) {
		e.preventDefault();
		document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
	}
</script>

<Seo
	title="Solar System Inspections - Professional Solar Performance Analysis Tasmania"
	description="Comprehensive solar system inspections in Tasmania. Protect your solar investment with professional performance analysis, safety checks, and detailed reporting. Ensure optimal efficiency and safety."
	keywords="solar system inspection Tasmania, solar performance analysis, solar safety inspection, solar system check Hobart, solar efficiency testing, solar panel inspection, solar system assessment"
	type="WebPage"
	faq={faqs}
/>

<div class="ds overflow-x-clip">
	<PageHero
		eyebrow="System inspections · Tasmania"
		image={heroImage}
		imageAlt="Solar panel inspection in Tasmania"
		lead="Your solar energy system is a valuable asset that powers your home and saves you money every day. Our comprehensive system integrity inspections ensure your system is safe, efficient, and performing at its best."
		titleSize="h1"
	>
		{#snippet title()}Protect Your Solar Investment with <span class="ds-text-gold"
				>Expert Inspections</span
			>{/snippet}
		{#snippet actions()}
			<a
				href="#contact-form"
				onclick={(e) => scrollTo(e, 'contact-form')}
				class="ds-btn ds-btn-gold ds-btn-lg">Book your inspection <ArrowRight class="size-5" /></a
			>
			<a
				href="#why-inspections"
				onclick={(e) => scrollTo(e, 'why-inspections')}
				class="ds-btn ds-btn-ghost ds-btn-lg">Learn more</a
			>
		{/snippet}
	</PageHero>

	<!-- Why inspections matter -->
	<section id="why-inspections" class="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 sm:py-32 lg:px-10">
		<SectionHeader eyebrow="Why inspect">
			{#snippet title()}Why system integrity inspections matter{/snippet}
			{#snippet aside()}
				<p>
					Solar and electrical systems are complex, and even minor issues can lead to reduced
					performance, safety hazards, or expensive repairs if left unchecked.
				</p>
			{/snippet}
		</SectionHeader>
		<dl class="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
			{#each stats as stat, i (stat.value)}
				<div class="ds-card flex flex-col p-6" use:reveal={stagger(i)}>
					<dt class="font-heading ds-text-gold text-3xl leading-tight">{stat.value}</dt>
					<dd class="mt-3 text-sm leading-6 text-zinc-400">{stat.label}</dd>
				</div>
			{/each}
		</dl>
	</section>

	<!-- What we offer -->
	<div class="px-2 sm:px-3">
		<section class="ds-light px-4 py-20 sm:px-8 sm:py-28">
			<div class="mx-auto max-w-7xl lg:px-4">
				<SectionHeader eyebrow="What we check" tone="light">
					{#snippet title()}Comprehensive solar system inspections{/snippet}
					{#snippet aside()}
						<p>
							Our Solar Accreditation Australia-accredited professionals provide thorough assessments
							tailored to Tasmania's unique weather conditions.
						</p>
					{/snippet}
				</SectionHeader>
				<div class="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
					{#each features as f, i (f.title)}
						<div
							class="rounded-card bg-white p-6 shadow-[0_20px_40px_-30px_rgb(0_0_0/0.25)] sm:p-8"
							use:reveal={stagger(i)}
						>
							<span class="ds-chip ds-chip-gold"><f.icon class="size-5" /></span>
							<h3 class="ds-h3 mt-8 text-ink-950">{f.title}</h3>
							<p class="mt-2 text-sm leading-6 text-zinc-600">{f.body}</p>
						</div>
					{/each}
					<div
						class="flex flex-col rounded-card bg-ink-950 p-6 text-white sm:p-8"
						use:reveal={stagger(5)}
					>
						<span class="ds-chip ds-chip-gold"><Clock class="size-5" /></span>
						<h3 class="ds-h3 mt-8 text-white">Quick & Convenient</h3>
						<p class="mt-2 text-sm leading-6 text-zinc-400">
							Most inspections take 1-2 hours and we work around your schedule.
						</p>
					</div>
				</div>
			</div>
		</section>
	</div>

	<div class="pt-16 sm:pt-24">
		<OfferPanel
			id="investment"
			eyebrow="Pricing"
			titleLead="Investment in Your"
			titleGold="Solar Future"
			intro="Professional inspection services that protect your solar investment and ensure optimal performance."
			price="$550"
			per="/Inspection"
			items={inclusions}
			image={offerImage}
			imageAlt="Solar panel inspection in Tasmania"
		>
			{#snippet note()}
				<strong class="text-gold-300">Fee waived</strong> if you proceed with a system upgrade through
				Maximum Solar
			{/snippet}
			{#snippet cta()}
				<a
					href="#contact-form"
					onclick={(e) => scrollTo(e, 'contact-form')}
					class="ds-btn ds-btn-gold ds-btn-lg"
					>Book your inspection today <ArrowRight class="size-5" /></a
				>
			{/snippet}
		</OfferPanel>
	</div>

	<FaqSection
		items={faqs}
		subtitle="Everything you need to know about our system integrity inspections."
	/>

	<EnquirySection
		eyebrow="Book an inspection"
		titleLead="Don't let small issues become"
		titleGold="big problems"
		intro="Protect your solar investment with a comprehensive professional inspection."
		formType="System Inspections"
		submitLabel="Book your inspection"
		successTitle="Your inspection request has been received!"
		successMessage="Thank you for your request. A member of our team will contact you shortly to schedule your system integrity inspection."
		againLabel="Submit Another Request"
		messagePlaceholder="Tell us about your solar system and when you'd like the inspection"
	/>
</div>
