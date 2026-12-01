<script lang="ts">
	import Seo from '$lib/components/SEO.svelte';
	import PageHero from '$lib/components/site/PageHero.svelte';
	import QuoteBand from '$lib/components/site/QuoteBand.svelte';
	import { reveal, REVEAL, stagger } from '$lib/design-system/reveal';
	import { ArrowRight } from '@lucide/svelte';

	import heroImage from '$lib/assets/images/the-process.jpg?enhanced';

	const steps = [
		"Give us a call, let us know what you're after and book an appointment.",
		'Send us your full bill, photos of your meter and roof. (We do new builds too so feel free to still send what you do have).',
		'We will come to your property, look at your bills, discuss your needs and assess your meter, roofing and wiring to determine what is needed. We will design a layout with you to your liking.',
		'We will then discuss the most suitable financial options to fit your budget and needs, then quote the best possible solar solution.',
		'Once paperwork is filled out, we can apply for a grid approval and book install for you. Install generally takes about a day, with the full process taking around 3-6 weeks.',
		'After installation, you can sit back, relax and reap your savings!'
	];
</script>

<Seo
	title="The Solar Process - How Solar Installation Works with Maximum Solar"
	description="Learn about Maximum Solar's personalized solar installation process in Tasmania. From consultation to installation, discover how we find the right energy solution for your home or business."
	keywords="solar installation process Tasmania, how solar works, solar consultation process, solar installation steps, Maximum Solar process, personalized solar solutions, solar assessment"
	type="WebPage"
/>

<div class="ds overflow-x-clip">
	<PageHero
		eyebrow="The process"
		image={heroImage}
		imageAlt="Maximum Solar consultant meeting with homeowners"
		lead="With Maximum Solar, you can trust we will find the right solution to suit your finances, property and situation."
		titleSize="h1"
	>
		{#snippet title()}In person, personalised energy solutions <span class="ds-text-gold"
				>for you and your home.</span
			>{/snippet}
		{#snippet actions()}
			<a href="/contact" class="ds-btn ds-btn-gold ds-btn-lg"
				>Book an appointment <ArrowRight class="size-5" /></a
			>
		{/snippet}
	</PageHero>

	<!-- Statement -->
	<section class="relative bg-ink-900 py-24 sm:py-32">
		<div class="ds-dots pointer-events-none absolute inset-0 opacity-60"></div>
		<div class="relative mx-auto max-w-4xl px-6 text-center lg:px-10">
			<p class="ds-eyebrow" use:reveal>We value your input.</p>
			<h2 class="ds-h1 mt-6 text-white" use:reveal={REVEAL.lede}>
				You have pain points, <span class="ds-text-gold">we have solutions.</span>
			</h2>
			<p class="ds-lead mx-auto mt-8 max-w-2xl text-zinc-300" use:reveal={REVEAL.lede * 2}>
				With our in person, at-home consultations, we can work with you by assessing your situation to
				find the most ideal energy solution and meet your needs.
			</p>
			<p class="font-heading mt-10 text-2xl text-gold-300" use:reveal={REVEAL.lede * 3}>
				Be the change, save the change.
			</p>
		</div>
	</section>

	<!-- How does it work -->
	<section id="about" class="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 sm:py-32 lg:px-10">
		<div class="grid gap-12 lg:grid-cols-12 lg:gap-16">
			<div class="lg:col-span-5">
				<div class="lg:sticky lg:top-28" use:reveal>
					<div class="overflow-hidden rounded-card">
						<enhanced:img
							alt="Home with rooftop solar panels"
							src="$lib/assets/images/the-process-2.jpg"
							class="aspect-[4/5] w-full object-cover"
							loading="lazy"
						/>
					</div>
				</div>
			</div>
			<div class="lg:col-span-7">
				<div use:reveal>
					<p class="ds-eyebrow">Our process</p>
					<h2 class="ds-h2 mt-5 text-white">How does it work?</h2>
					<p class="ds-lead mt-6 text-zinc-300">
						There are several stages to getting set up for renewable energy at your property or
						business, below is our standard process.
					</p>
				</div>
				<ol class="mt-10 grid gap-3">
					{#each steps as step, i (step)}
						<li class="ds-card flex items-start gap-5 p-5 sm:p-6" use:reveal={stagger(i)}>
							<span class="font-heading ds-text-gold w-10 shrink-0 text-3xl leading-none"
								>{String(i + 1).padStart(2, '0')}</span
							>
							<span class="leading-7 text-zinc-300">{step}</span>
						</li>
					{/each}
				</ol>
				<div class="mt-10">
					<a href="/contact" class="ds-btn ds-btn-gold">Book now <ArrowRight class="size-4" /></a>
				</div>
			</div>
		</div>
	</section>

	<QuoteBand />
</div>
