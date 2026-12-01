<script lang="ts">
	import Seo from '$lib/components/SEO.svelte';
	import PageHero from '$lib/components/site/PageHero.svelte';
	import SectionHeader from '$lib/components/site/SectionHeader.svelte';
	import OfferPanel from '$lib/components/site/OfferPanel.svelte';
	import FaqSection from '$lib/components/site/FaqSection.svelte';
	import EnquirySection from '$lib/components/site/EnquirySection.svelte';
	import { reveal, stagger } from '$lib/design-system/reveal';
	import { ArrowRight } from '@lucide/svelte';

	import heroImage from '$lib/assets/images/why-solar-2.jpg?enhanced';
	import planImage from '$lib/assets/images/maintenance-plans.jpeg?enhanced';
	import efficiencyIcon from '$lib/assets/images/icons/reduced-carbon.png?enhanced';
	import lifespanIcon from '$lib/assets/images/icons/house.png?enhanced';
	import serviceIcon from '$lib/assets/images/icons/stress-free.png?enhanced';
	import supportIcon from '$lib/assets/images/icons/trusted-company.png?enhanced';

	const reasons = [
		{
			icon: efficiencyIcon,
			title: 'Maximise Efficiency',
			body: "Regular inspections and cleanings ensure your panels are always producing as much energy as possible, even in Tasmania's challenging climate."
		},
		{
			icon: lifespanIcon,
			title: 'Extend System Lifespan',
			body: 'Preventative maintenance reduces wear and tear, helping your system last for decades and protecting your investment.'
		},
		{
			icon: serviceIcon,
			title: 'Professional Service',
			body: 'All work is performed by experienced, Solar Accreditation Australia-accredited technicians who know Tasmanian solar inside and out.'
		},
		{
			icon: supportIcon,
			title: 'Priority Support',
			body: 'As a maintenance plan member, you receive priority scheduling and exclusive discounts on repairs and upgrades.'
		}
	];

	const inclusions = [
		'Two comprehensive inspections per year',
		'One professional cleaning service',
		'Continuous performance monitoring',
		'Priority support & discounted repairs'
	];

	const steps = [
		{
			title: 'Sign Up Online',
			body: 'Complete our simple registration form with no paperwork or hassle.'
		},
		{
			title: "We'll Contact You",
			body: 'Our friendly team will schedule your first inspection and cleaning at a time that suits you.'
		},
		{
			title: 'Sit Back & Relax',
			body: "Enjoy peace of mind, knowing your solar system is in expert hands. We'll remind you when your next service is due and keep you updated on your system's health."
		}
	];

	const faqs = [
		{
			question: 'Why is regular maintenance important for solar panels?',
			answer:
				'Maintenance prevents performance losses caused by dirt, shading, or minor faults. It also helps you avoid unexpected breakdowns and maximises your savings over the life of your system.'
		},
		{
			question: 'What does the inspection involve?',
			answer:
				'We assess every component: panel output, inverter function, electrical safety, mounting stability, and overall system health. We also check for shading, debris, and signs of animal or weather damage.'
		},
		{
			question: 'How do I schedule my cleaning?',
			answer:
				"After signing up, we'll contact you to arrange your annual cleaning and inspections at times that suit you. You'll receive reminders before each visit."
		},
		{
			question: 'What if my system needs repairs?',
			answer:
				"If we find any issues, we'll provide a detailed report and a no-obligation quote. Maintenance plan members get priority scheduling and discounted rates on repairs."
		},
		{
			question: 'Can I cancel my plan?',
			answer:
				"Yes, you can cancel at any time. Simply contact our customer service team and we'll handle the process for you."
		},
		{
			question: 'Are there additional costs?',
			answer:
				'Your plan includes two inspections and one cleaning per year. Any repairs or extra cleanings are quoted separately, with discounts for plan members.'
		},
		{
			question: 'Is this plan suitable for commercial systems?',
			answer:
				'Absolutely! We offer tailored maintenance plans for commercial, agricultural, and residential systems of all sizes.'
		},
		{
			question: 'What areas do you service?',
			answer:
				'We proudly service all of Tasmania, including Hobart, Launceston, Devonport, Burnie, and surrounding regions.'
		}
	];

	function scrollTo(e: MouseEvent, id: string) {
		e.preventDefault();
		document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
	}
</script>

<Seo
	title="Solar Maintenance Plans - Keep Your System Running at Peak Performance"
	description="Professional solar maintenance plans in Tasmania. Keep your solar panels performing optimally with regular inspections, cleaning, and professional care. Protect your solar investment with Maximum Solar."
	keywords="solar maintenance Tasmania, solar panel cleaning, solar system servicing, solar inspection plans, solar panel maintenance Hobart, solar system care, preventive solar maintenance"
	type="WebPage"
	faq={faqs}
/>

<div class="ds overflow-x-clip">
	<PageHero
		eyebrow="Maintenance plans · Tasmania"
		image={heroImage}
		imageAlt="Solar panels on Tasmanian roof - maintenance background"
		lead="Keep Your Solar System Performing at Its Best, Year After Year"
	>
		{#snippet title()}Solar Maintenance <span class="ds-text-gold">Plans</span>{/snippet}
		{#snippet actions()}
			<a href="#plans" onclick={(e) => scrollTo(e, 'plans')} class="ds-btn ds-btn-gold ds-btn-lg"
				>View our plans <ArrowRight class="size-5" /></a
			>
			<a
				href="#contact-form"
				onclick={(e) => scrollTo(e, 'contact-form')}
				class="ds-btn ds-btn-ghost ds-btn-lg">Sign up today</a
			>
		{/snippet}
		<p class="mt-6 max-w-2xl text-zinc-300">
			At Maximum Solar, we believe a well-maintained solar system is the key to maximising your
			energy savings and extending the life of your investment. Our tailored Solar Maintenance Plans
			are designed for Tasmanian conditions and provide hassle-free, professional care for your
			system so you can enjoy clean, reliable energy all year round.
		</p>
	</PageHero>

	<!-- Why a plan -->
	<section class="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-10">
		<SectionHeader eyebrow="Why a plan">
			{#snippet title()}Professional solar system care you can trust{/snippet}
			{#snippet aside()}
				<p>
					Solar panels are built tough, but even the best systems need a little TLC to keep running at
					peak performance. Dust, lichen, bird droppings, and weather can all reduce your system's
					output over time. With Maximum Solar's maintenance plans, you'll never have to worry about
					your system's health. We'll handle everything, so you can focus on enjoying the benefits.
				</p>
			{/snippet}
		</SectionHeader>

		<h3 class="ds-h3 mt-16 text-white" use:reveal>Why choose our maintenance plans?</h3>
		<div class="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
			{#each reasons as r, i (r.title)}
				<div class="ds-card flex flex-col p-6" use:reveal={stagger(i)}>
					<span class="grid size-16 place-items-center rounded-inner bg-white/6">
						<enhanced:img src={r.icon} alt="" sizes="48px" class="h-9 w-auto opacity-90" />
					</span>
					<h4 class="ds-h3 mt-8 text-white">{r.title}</h4>
					<p class="mt-2 text-sm leading-6 text-zinc-400">{r.body}</p>
				</div>
			{/each}
		</div>
	</section>

	<OfferPanel
		id="plans"
		eyebrow="Our plan"
		titleLead="Invest in Your"
		titleGold="Solar Future"
		intro="Our comprehensive maintenance plan ensures your solar investment continues to deliver maximum returns year after year."
		price="$799"
		per="/year"
		items={inclusions}
		image={planImage}
		imageAlt="Solar panel inspection in Tasmania"
	>
		{#snippet note()}
			Don't let poor maintenance cost you thousands in lost efficiency.
			<strong class="text-gold-300">Protect your investment today.</strong>
		{/snippet}
		{#snippet cta()}
			<a
				href="#contact-form"
				onclick={(e) => scrollTo(e, 'contact-form')}
				class="ds-btn ds-btn-gold ds-btn-lg">Sign up today <ArrowRight class="size-5" /></a
			>
		{/snippet}
	</OfferPanel>

	<!-- How it works -->
	<section class="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-10">
		<SectionHeader eyebrow="Getting started">
			{#snippet title()}How it works{/snippet}
			{#snippet aside()}
				<p>
					Getting started with our maintenance plan is simple and hassle-free. Follow these three easy
					steps to protect your solar investment.
				</p>
			{/snippet}
		</SectionHeader>
		<ol class="mt-12 grid gap-3 lg:grid-cols-3 lg:gap-4">
			{#each steps as step, i (step.title)}
				<li class="ds-card p-6 sm:p-8" use:reveal={stagger(i)}>
					<span class="font-heading ds-text-gold text-5xl">{String(i + 1).padStart(2, '0')}</span>
					<h3 class="ds-h3 mt-6 text-white">{step.title}</h3>
					<p class="mt-2 text-zinc-400">{step.body}</p>
				</li>
			{/each}
		</ol>
	</section>

	<div class="bg-ink-900">
		<FaqSection items={faqs} />
	</div>

	<div class="pt-16 sm:pt-24">
		<EnquirySection
			eyebrow="Get started today"
			titleLead="Ready to protect your"
			titleGold="solar investment?"
			intro="Protect your solar investment with a comprehensive professional inspection."
			formType="Maintenance Plans"
			submitLabel="Book your inspection"
			successTitle="Your inspection request has been received!"
			successMessage="Thank you for your request. A member of our team will contact you shortly to schedule your system integrity inspection."
			againLabel="Submit Another Request"
			messagePlaceholder="Tell us about your solar system and when you'd like the inspection"
		/>
	</div>
</div>
