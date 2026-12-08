<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import CommunityClubs from './CommunityClubs.svelte';
	import QuoteBand from '$lib/components/site/QuoteBand.svelte';
	import { reveal, REVEAL, stagger } from '$lib/design-system/reveal';

	import financialIncentives from '$lib/assets/images/icons/financial-incentives.png?enhanced';
	import trustedCompany from '$lib/assets/images/icons/trusted-company.png?enhanced';
	import reducedBills from '$lib/assets/images/icons/reduced-bills.png?enhanced';
	import upfrontOptions from '$lib/assets/images/icons/upfront-options.png?enhanced';
	import reducedCarbon from '$lib/assets/images/icons/reduced-carbon.png?enhanced';
	import stressFree from '$lib/assets/images/icons/stress-free.png?enhanced';

	const reasons = [
		{ icon: financialIncentives, label: 'Financial incentives' },
		{ icon: trustedCompany, label: 'Local trusted company' },
		{ icon: reducedBills, label: 'Reduced power bills' },
		{ icon: upfrontOptions, label: '$0 upfront options' },
		{ icon: reducedCarbon, label: 'Reduced carbon footprint' },
		{ icon: stressFree, label: 'Stress free installation' }
	];
	const stats = [
		{ value: '10 Year', label: 'Workmanship Warranty' },
		{ value: 'CEC', label: 'Accredited Installers' },
		{ value: 'Marine Grade', label: 'Rust-Proof Steel Racking' },
		{ value: '25 Year', label: 'Panel Warranty' }
	];
</script>

<!-- Why go solar -->
<section class="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-10">
	<div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
		<div class="max-w-2xl" use:reveal>
			<p class="ds-eyebrow">Why solar</p>
			<h2 class="ds-h2 mt-5 text-white">Why go <span class="ds-text-gold">solar?</span></h2>
		</div>
		<p class="max-w-md text-zinc-400" use:reveal={REVEAL.lede}>
			With rising power costs and pressure on Australia’s precious natural resources, solar is one of
			the few ways that people can regain power (literally!) by protecting themselves from inflation
			and becoming more self sufficient with their energy.
		</p>
	</div>

	<div class="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
		{#each reasons as r, i (r.label)}
			<div
				class="ds-card flex min-w-0 flex-col items-start gap-4 p-4 sm:p-6 md:flex-row md:items-center md:gap-5"
				use:reveal={stagger(i)}
			>
				<span
					class="grid size-14 shrink-0 place-items-center rounded-inner bg-white/6 sm:size-16 md:size-20"
				>
					<enhanced:img src={r.icon} alt="" sizes="56px" class="h-9 w-auto opacity-90 sm:h-10 md:h-12" />
				</span>
				<p class="ds-h3 min-w-0 text-white [overflow-wrap:anywhere]">{r.label}</p>
			</div>
		{/each}
	</div>

	<!-- Guarantees over the drone loop -->
	<div
		class="relative isolate mt-4 overflow-hidden rounded-panel px-6 py-16 sm:px-10 sm:py-20"
		use:reveal={REVEAL.lede}
	>
		<video
			autoplay
			muted
			loop
			playsinline
			aria-hidden="true"
			class="absolute inset-0 -z-20 h-full w-full object-cover"
		>
			<source src="/videos/why-solar.mp4" type="video/mp4" />
		</video>
		<div class="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950/85 via-ink-950/60 to-ink-950/40"></div>
		<div class="grid grid-cols-2 gap-y-10 lg:grid-cols-4">
			{#each stats as s, i (s.value)}
				<div class="px-2 text-center lg:border-l lg:border-white/12 lg:first:border-l-0">
					<p class="font-heading ds-text-gold text-4xl sm:text-5xl">{s.value}</p>
					<p class="mt-2 text-sm font-semibold text-zinc-200 sm:text-base">{s.label}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<CommunityClubs />

<!-- Referrals -->
<section class="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-10">
	<div class="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
		<div class="overflow-hidden rounded-card" use:reveal>
			<enhanced:img
				src="/src/lib/assets/images/community-groups.web.jpg"
				alt="A multi-generational family with a Black man holding a baby, standing next to an older white couple in a garden setting."
				class="aspect-[4/3] w-full object-cover"
				loading="lazy"
			/>
		</div>
		<div use:reveal={REVEAL.lede}>
			<p class="ds-eyebrow">Referrals</p>
			<h2 class="ds-h2 mt-5 text-white">Do you have referrals or are part of a community group?</h2>
			<p class="ds-lead mt-6 text-zinc-300">
				You can earn bonuses, rewards or discounts by referring people you know to us.
			</p>
			<div class="mt-6 space-y-4 text-zinc-400">
				<p>
					We reward our loyal customers with special discounts, deals and incentives for those who
					bring new business to us.
				</p>
				<p>
					If you have referrals, or belong to a community or club, contact us today to find out how
					you can benefit.
				</p>
			</div>
			<div class="mt-10">
				<a href="/contact" class="ds-btn ds-btn-gold">Contact us <ArrowRight class="size-4" /></a>
			</div>
		</div>
	</div>
</section>

<!-- Closing testimonial -->
<section class="px-2 sm:px-3">
	<div
		class="relative isolate mx-auto flex items-center justify-center overflow-hidden rounded-panel px-6 py-28 lg:py-40"
	>
		<enhanced:img
			src="/src/lib/assets/images/why-solar-2.jpg"
			alt=""
			class="absolute inset-0 -z-20 h-full w-full object-cover"
		/>
		<div class="absolute inset-0 -z-10 bg-ink-950/65"></div>
		<figure class="mx-auto max-w-4xl text-center" use:reveal>
			<div class="flex justify-center">
				<enhanced:img src="/src/lib/assets/images/lion-mark.png" alt="" class="h-12 w-auto" />
			</div>
			<blockquote class="font-heading mt-8 text-2xl leading-snug text-white sm:text-4xl">
				“This company has exceeded, our expectations from start to finish. With their amazing
				customer service, knowledge, information and quality of their product. We are extremely
				happy with our solar panels not only are we saving money, but they also look great too. We
				would highly recommend Maximum solar.”
			</blockquote>
			<figcaption class="mt-8 text-sm font-semibold tracking-[0.2em] text-gold-300 uppercase">
				Sabrina Symons
			</figcaption>
		</figure>
	</div>
</section>

<QuoteBand />
