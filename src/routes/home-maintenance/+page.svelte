<script lang="ts">
	import Seo from '$lib/components/SEO.svelte';
	import ContactDialog from '$lib/components/home/ContactDialog.svelte';
	import PageHero from '$lib/components/site/PageHero.svelte';
	import SectionHeader from '$lib/components/site/SectionHeader.svelte';
	import FaqSection from '$lib/components/site/FaqSection.svelte';
	import QuoteBand from '$lib/components/site/QuoteBand.svelte';
	import { reveal, REVEAL, stagger } from '$lib/design-system/reveal';
	import { fade } from 'svelte/transition';
	import {
		ArrowRight,
		BarChart3,
		ClipboardCheck,
		Cloud,
		Home,
		Search,
		Shield,
		Wrench,
		Zap
	} from '@lucide/svelte';

	import heroImage from '$lib/assets/images/site-maintenance.jpg?enhanced';
	import tindo from '$lib/assets/images/logos/tindo.png?enhanced';
	import sungrow from '$lib/assets/images/logos/sungrow.jpg?enhanced';
	import fronius from '$lib/assets/images/logos/fronius.jpg?enhanced';
	import sma from '$lib/assets/images/logos/sma.png?enhanced';
	import trina from '$lib/assets/images/logos/trina.png?enhanced';

	type Category = 'roofing' | 'electrical' | 'heatpumps' | 'energy';
	const services: { category: Category; name: string; icon: typeof Home; description: string }[] =
		[
			{
				category: 'roofing',
				name: 'Roof Assessments',
				icon: Search,
				description:
					'Our experienced team conducts thorough inspections to identify leaks, wear, storm damage, and structural issues before they become costly problems.'
			},
			{
				category: 'roofing',
				name: 'Roof Maintenance',
				icon: Wrench,
				description:
					'Regular upkeep, including gutter cleaning, minor repairs, and preventative treatments, extends the life of your roof and protects your property.'
			},
			{
				category: 'roofing',
				name: 'Repairs & Re-Roofs (Pre-Installs)',
				icon: Shield,
				description:
					'We handle everything from patching leaks to complete re-roofing, ensuring your property is ready for solar installation or just Tasmanian weather.'
			},
			{
				category: 'roofing',
				name: 'Roof Painting',
				icon: Cloud,
				description:
					'Our premium paints and coatings protect your roof from the elements, improve energy efficiency by reflecting heat, and give your home a fresh, attractive look.'
			},
			{
				category: 'electrical',
				name: 'Electrical Maintenance',
				icon: Zap,
				description:
					'From switchboard upgrades to safety checks and rewiring, our licensed electricians ensure your system is safe, compliant, and future-ready.'
			},
			{
				category: 'electrical',
				name: 'New & Old Systems',
				icon: Shield,
				description:
					"We service both modern and legacy systems, bringing older properties up to today's standards."
			},
			{
				category: 'heatpumps',
				name: 'Installation & Maintenance',
				icon: Wrench,
				description:
					'Heat pumps are a smart, energy-efficient choice for Tasmanian homes. We offer expert installation, regular servicing, and repairs to keep your system running smoothly.'
			},
			{
				category: 'energy',
				name: 'Professional Energy Assessment',
				icon: BarChart3,
				description:
					"Our experts assess your property's energy use and provide practical recommendations to cut costs and boost efficiency."
			}
		];
	const categoryLabels: Record<Category, string> = {
		roofing: 'Roofing Services',
		electrical: 'Electrical Services',
		heatpumps: 'Heat Pumps',
		energy: 'Energy Services'
	};
	const tabs: { value: 'all' | Category; label: string; icon: typeof Home }[] = [
		{ value: 'all', label: 'All', icon: Shield },
		{ value: 'roofing', label: 'Roofing', icon: Home },
		{ value: 'electrical', label: 'Electrical', icon: Zap },
		{ value: 'heatpumps', label: 'Heat Pumps', icon: Wrench }
	];
	let activeTab = $state<'all' | Category>('all');
	const visible = $derived(
		activeTab === 'all' ? services : services.filter((s) => s.category === activeTab)
	);

	const brands = [
		{ src: tindo, alt: 'Tindo' },
		{ src: sungrow, alt: 'Sungrow' },
		{ src: fronius, alt: 'Fronius' },
		{ src: sma, alt: 'SMA' },
		{ src: trina, alt: 'Trina' }
	];

	const faqs = [
		{
			question: 'Why is regular roof maintenance important?',
			answer:
				"Tasmania's weather can be harsh on roofs. Regular maintenance prevents leaks, extends roof lifespan, and protects your property from water damage and costly repairs."
		},
		{
			question: 'What are the benefits of roof painting?',
			answer:
				"Roof painting shields your roof from UV and weather damage, improves energy efficiency by reflecting sunlight, and enhances your home's appearance."
		},
		{
			question: 'How often should I have my roof inspected?',
			answer:
				'We recommend annual inspections, especially after storms or heavy rainfall. Early detection of issues saves money in the long run.'
		},
		{
			question: 'What does an energy audit involve?',
			answer:
				"We assess your property's energy consumption, insulation, and appliances, then suggest practical improvements to reduce costs and environmental impact."
		},
		{
			question: 'Why install a heat pump?',
			answer:
				'Heat pumps are highly efficient for both heating and cooling, helping you save on energy bills and reduce emissions.'
		},
		{
			question: 'Do you offer warranties?',
			answer: 'Yes, all our work is backed by strong warranties and our commitment to quality.'
		},
		{
			question: 'Are your technicians licensed and insured?',
			answer:
				'Absolutely. All Maximum Solar staff are fully qualified, licensed, and insured for your peace of mind.'
		},
		{
			question: 'Can you coordinate multiple jobs at once?',
			answer:
				'Yes! Our one-stop approach means we can handle roofing, electrical, and renewable upgrades in a single, streamlined project.'
		}
	];

	function scrollTo(e: MouseEvent, id: string) {
		e.preventDefault();
		document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
	}
</script>

<Seo
	title="Home Maintenance Services - Professional Property & Solar System Care"
	description="Comprehensive home maintenance services in Tasmania including roofing, electrical work, solar system care, and property maintenance. Professional, reliable service for residential and commercial properties."
	keywords="home maintenance Tasmania, property maintenance services, roofing services Hobart, electrical maintenance, solar system maintenance, building maintenance, residential maintenance"
	type="WebPage"
	faq={faqs}
/>

<div class="ds overflow-x-clip">
	<PageHero
		eyebrow="Home maintenance · Tasmania"
		image={heroImage}
		imageAlt="Professional maintenance services in Tasmania"
		lead="Maximum Solar gives you the competitive edge when preparing your home for solar."
	>
		{#snippet title()}Home <span class="ds-text-gold">Maintenance</span>{/snippet}
		{#snippet actions()}
			<a href="#contact" onclick={(e) => scrollTo(e, 'contact')} class="ds-btn ds-btn-gold ds-btn-lg"
				>Book free consultation <ArrowRight class="size-5" /></a
			>
			<a href="#services" onclick={(e) => scrollTo(e, 'services')} class="ds-btn ds-btn-ghost ds-btn-lg"
				>Our services</a
			>
		{/snippet}
		<p class="mt-6 max-w-2xl text-zinc-300">
			As Tasmania’s trusted one-stop shop, we specialise in restoring and optimising your property’s
			key systems in roofing and electrical to ensure your home is ready for a seamless solar
			installation.
		</p>
	</PageHero>

	<!-- Protecting your investment -->
	<section id="about" class="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 sm:py-32 lg:px-10">
		<div class="grid gap-10 lg:grid-cols-12 lg:gap-16">
			<div class="lg:col-span-5" use:reveal>
				<p class="ds-eyebrow">One-stop shop</p>
				<h2 class="ds-h2 mt-5 text-white">Protecting your investment</h2>
			</div>
			<div class="space-y-6 lg:col-span-7" use:reveal={REVEAL.lede}>
				<p class="ds-lead text-zinc-200">
					Your home or business is a major investment, and keeping it in top condition is essential
					for comfort, safety, and long-term value. From storm-damaged roofs to ageing electrical
					systems and the latest in renewable technology, Maximum Solar is your one-stop shop for
					expert maintenance and installations across Tasmania.
				</p>
				<p class="leading-8 text-zinc-400">
					With our convenient, all-in-one approach, you benefit from local expertise, quality
					workmanship, and the peace of mind that comes from working with a single, trusted provider.
				</p>
			</div>
		</div>

		<div class="mt-14 grid gap-4 lg:grid-cols-2">
			<div class="ds-card p-6 sm:p-8" use:reveal>
				<span class="ds-chip ds-chip-gold"><Home class="size-5" /></span>
				<h3 class="ds-h3 mt-8 text-white">Pre-Installation Services</h3>
				<p class="mt-3 text-zinc-400">
					We take care of essential tasks like re-roofing and painting to ensure your property is in
					peak condition before your solar system is installed. Our tailored approach prepares your
					home for optimal solar performance and helps prevent future issues.
				</p>
			</div>
			<div class="ds-card p-6 sm:p-8" use:reveal={stagger(1)}>
				<span class="ds-chip ds-chip-gold"><ClipboardCheck class="size-5" /></span>
				<h3 class="ds-h3 mt-8 text-white">Post-Installation Integrity Checks</h3>
				<p class="mt-3 text-zinc-400">
					For homes with existing solar, our team conducts thorough integrity checks to make sure your
					roof continues to support your solar system safely and reliably. This proactive service
					helps maintain the performance and longevity of your solar investment.
				</p>
			</div>
		</div>
		<div class="mt-10">
			<a href="/contact" class="ds-btn ds-btn-gold">Book an appointment <ArrowRight class="size-4" /></a>
		</div>
	</section>

	<!-- Services -->
	<section id="services" class="scroll-mt-24 bg-ink-900 py-24 sm:py-32">
		<div class="mx-auto max-w-7xl px-6 lg:px-10">
			<SectionHeader eyebrow="What we do">
				{#snippet title()}Our services{/snippet}
				{#snippet aside()}<p>Comprehensive maintenance solutions for all your property needs</p>{/snippet}
			</SectionHeader>

			<div
				class="mt-10 flex w-fit max-w-full gap-1 overflow-x-auto rounded-full bg-white/6 p-1.5"
				role="tablist"
				aria-label="Filter services"
			>
				{#each tabs as tab (tab.value)}
					<button
						type="button"
						role="tab"
						aria-selected={activeTab === tab.value}
						onclick={() => (activeTab = tab.value)}
						class="flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition {activeTab ===
						tab.value
							? 'bg-gold-gradient text-[#1f1400]'
							: 'text-zinc-300 hover:bg-white/8 hover:text-white'}"
					>
						<tab.icon class="size-4" />
						{tab.label}
					</button>
				{/each}
			</div>

			{#key activeTab}
				<div
					class="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4"
					in:fade={{ duration: 200 }}
				>
					{#each visible as s (s.name)}
						<div class="ds-card flex flex-col p-6 sm:p-8">
							<span class="ds-chip ds-chip-gold"><s.icon class="size-5" /></span>
							<h3 class="ds-h3 mt-8 text-white">{s.name}</h3>
							<p class="mt-2 flex-1 text-sm leading-6 text-zinc-400">{s.description}</p>
							{#if activeTab === 'all'}
								<p class="mt-5 text-xs font-semibold tracking-[0.14em] text-zinc-500 uppercase">
									{categoryLabels[s.category]}
								</p>
							{/if}
						</div>
					{/each}
				</div>
			{/key}

			<div class="mt-12">
				<ContactDialog variant="gold" />
			</div>
		</div>
	</section>

	<!-- Brands + local expertise -->
	<div class="px-2 pt-2 sm:px-3">
		<section class="ds-light px-4 py-20 sm:px-8 sm:py-24">
			<div class="mx-auto max-w-6xl">
				<div class="grid grid-cols-2 items-center gap-x-10 gap-y-8 sm:grid-cols-5">
					{#each brands as b, i (b.alt)}
						<div use:reveal={stagger(i)}>
							<enhanced:img
								src={b.src}
								alt={b.alt}
								sizes="160px"
								class="mx-auto max-h-14 w-auto object-contain opacity-75 mix-blend-multiply grayscale transition hover:opacity-100 hover:grayscale-0"
							/>
						</div>
					{/each}
				</div>
				<div class="mt-20 border-t border-black/10 pt-16">
					<SectionHeader eyebrow="100% Tasmanian" tone="light" layout="center">
						{#snippet title()}Local expertise{/snippet}
						{#snippet aside()}
							<p>
								Maximum Solar is 100% Tasmanian owned and operated. We're proud to have served
								thousands of homes and businesses across the state, earning a reputation for quality,
								reliability, and genuine local care.
							</p>
						{/snippet}
					</SectionHeader>
				</div>
			</div>
		</section>
	</div>

	<FaqSection
		items={faqs}
		subtitle="Get answers to common questions about our maintenance services"
	/>

	<QuoteBand
		id="contact"
		titleLead="Book your free"
		titleGold="consultation"
		lede="Ready to protect your property and save on energy? Contact Maximum Solar's Maintenance Division for a no-obligation consultation or roof assessment."
		ctaLabel="Book now"
	/>
</div>
