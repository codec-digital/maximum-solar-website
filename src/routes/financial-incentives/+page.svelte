<script lang="ts">
	import Seo from '$lib/components/SEO.svelte';
	import PageHero from '$lib/components/site/PageHero.svelte';
	import QuoteBand from '$lib/components/site/QuoteBand.svelte';
	import { reveal, REVEAL, stagger } from '$lib/design-system/reveal';
	import { ArrowRight, Check, Plus } from '@lucide/svelte';

	import heroImage from '$lib/assets/images/financial-incentives.jpg?enhanced';
	import closingImage from '$lib/assets/images/financial-incentives-2.jpeg?enhanced';

	const stcPoints = [
		'STCs are available to everyone in Australia, be it businesses or households.',
		'You do not need to apply for them. Your solar retailer would redeem them for you, then apply it as a point of sale discount when you purchase your solar system.',
		'Without STCs, the cost of solar would be at least 30% higher.',
		'There is no limit as to the number of properties you can get STCs for i.e. you can get them for your main residence, your investment property, your small business ... there are no limits.',
		"The earlier you switch to solar, the higher the value of STCs you'll get hence the greater discount applicable for your solar system."
	];
</script>

<Seo
	title="Solar Financial Incentives & Rebates - Maximum Solar Tasmania"
	description="Discover solar rebates, STCs, and financial incentives available in Tasmania. Learn about government solar schemes, referral bonuses, and interest-free loans to make solar affordable."
	keywords="solar rebates Tasmania, solar incentives, STC certificates, solar financial assistance, government solar schemes, solar loans, renewable energy incentives, Maximum Solar rebates"
	type="WebPage"
/>

<div class="ds overflow-x-clip">
	<PageHero eyebrow="Financial incentives" image={heroImage} imageAlt="Modern home with a solar panel roof">
		{#snippet title()}Financial incentives <span class="ds-text-gold">to help you go green.</span
			>{/snippet}
		{#snippet actions()}
			<a href="/contact" class="ds-btn ds-btn-gold ds-btn-lg"
				>Book an appointment <ArrowRight class="size-5" /></a
			>
		{/snippet}
	</PageHero>

	<!-- Intro -->
	<section id="about" class="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 sm:py-32 lg:px-10">
		<div class="grid gap-10 lg:grid-cols-12 lg:gap-16">
			<div class="lg:col-span-5" use:reveal>
				<p class="ds-eyebrow">Going green</p>
				<p class="ds-h3 mt-5 !text-[clamp(1.5rem,1vw+1.2rem,2rem)] leading-snug text-white">
					Solar energy is a renewable and clean source of power that harnesses energy from the sun to
					produce electricity.
				</p>
			</div>
			<div class="space-y-6 lg:col-span-7" use:reveal={REVEAL.lede}>
				<p class="ds-lead text-zinc-200">
					Generating power this way does not produce harmful greenhouse gasses into the atmosphere,
					which has a positive effect on the environment.
				</p>
				<p class="leading-8 text-zinc-400">
					The Tasmanian state government has set ambitious renewable energy targets to be net zero by
					2030 and the installation of solar panels plays a crucial role in achieving these goals. By
					incentivising solar panel installation, Tasmania is taking a proactive approach towards
					transitioning to a greener and more sustainable energy future. Below are some of the
					available financial incentives to help people go renewable.
				</p>
			</div>
		</div>
	</section>

	<!-- Available incentives -->
	<section class="bg-ink-900 py-24 sm:py-32">
		<div class="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
			<div class="lg:col-span-5">
				<div class="lg:sticky lg:top-28" use:reveal>
					<p class="ds-eyebrow">What's available</p>
					<h2 class="ds-h2 mt-5 text-white">Available incentives</h2>
					<p class="ds-lead mt-6 font-semibold text-zinc-200 italic">
						You don’t always have to pay upfront to afford solar.
					</p>
					<p class="mt-4 leading-8 text-zinc-400">
						There are many ways to work around your financial situation, so book a consultation with
						us today to find out what you’re eligible to receive.
					</p>
					<div class="mt-8">
						<a href="/contact" class="ds-btn ds-btn-gold"
							>Book an appointment <ArrowRight class="size-4" /></a
						>
					</div>
				</div>
			</div>

			<div class="ds-accordion lg:col-span-7">
				<details open use:reveal>
					<summary class="text-xl text-white">
						Solar Rebates
						<span class="ds-acc-icon"><Plus class="size-4" /></span>
					</summary>
					<div class="space-y-4 px-6 pb-6 leading-7 text-zinc-400">
						<p>
							On a national scale, the Australian Federal Government implemented what’s called the
							“Small-scale Renewable Energy Scheme” to help households and businesses reduce the
							upfront cost of installing solar.
						</p>
						<p>
							How it works is that the scheme will award a number of Small-scale Technology
							Certificates (STCs) to eligible households and businesses that install solar panels at
							their premises.
						</p>
						<p class="pt-2 font-semibold text-white">Important information:</p>
						<ul class="space-y-3">
							{#each stcPoints as point (point)}
								<li class="flex items-start gap-3">
									<span class="ds-chip ds-chip-gold mt-0.5 !size-6 !rounded-full"
										><Check class="size-3.5" /></span
									>
									{point}
								</li>
							{/each}
						</ul>
					</div>
				</details>
				<details use:reveal={stagger(1)}>
					<summary class="text-xl text-white">
						Referral Bonuses
						<span class="ds-acc-icon"><Plus class="size-4" /></span>
					</summary>
					<div class="space-y-4 px-6 pb-6 leading-7 text-zinc-400">
						<p>Maximum Solar is all for rewarding those who bring business to us.</p>
						<p>
							We can sponsor clubs with discounted membership prices, give referral cash bonuses, or
							vouchers to local stores.
						</p>
						<p>Enquire with us today to see how you can earn with us!</p>
					</div>
				</details>
			</div>
		</div>
	</section>

	<!-- Closing statement -->
	<section class="px-2 pt-16 sm:px-3 sm:pt-24">
		<div
			class="relative isolate mx-auto flex items-center justify-center overflow-hidden rounded-panel px-6 py-28 lg:py-40"
		>
			<enhanced:img
				src={closingImage}
				alt=""
				sizes="100vw"
				class="absolute inset-0 -z-20 h-full w-full object-cover object-bottom"
			/>
			<div class="absolute inset-0 -z-10 bg-ink-950/45"></div>
			<h2 class="ds-display max-w-5xl text-center text-white" use:reveal>
				Solar Brilliance, <span class="ds-text-gold">Financial Resilience.</span>
			</h2>
		</div>
	</section>

	<QuoteBand />
</div>
