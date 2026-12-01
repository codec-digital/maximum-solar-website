<script lang="ts">
	import DsNav from '$lib/design-system/DsNav.svelte';
	import DsFooter from '$lib/design-system/DsFooter.svelte';
	import { reveal, REVEAL, stagger } from '$lib/design-system/reveal';
	import Seo from '$lib/components/SEO.svelte';
	import { onMount } from 'svelte';
	import {
		ArrowRight,
		Award,
		BatteryCharging,
		CalendarCheck,
		CheckCircle2,
		MapPin,
		Pause,
		Phone,
		Play,
		PlugZap,
		Plus,
		Power,
		ShieldCheck,
		Star,
		Wrench
	} from '@lucide/svelte';

	// ---------- Hero video ----------
	let heroVideo = $state<HTMLVideoElement>();
	let heroPlaying = $state(false);

	onMount(() => {
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
			?.saveData;
		if (!reduce && !saveData) heroVideo?.play().catch(() => {});
	});

	function toggleHero() {
		if (!heroVideo) return;
		if (heroVideo.paused) heroVideo.play().catch(() => {});
		else heroVideo.pause();
	}

	// ---------- Promo video ----------
	let promoVideo = $state<HTMLVideoElement>();
	let promoStarted = $state(false);
	function playPromo() {
		promoStarted = true;
		promoVideo?.play().catch(() => {});
	}

	// ---------- Content (real copy from the current site) ----------
	const stats = [
		{ icon: Award, value: '13+', unit: 'years', label: 'Local industry experience' },
		{ icon: MapPin, value: '100%', unit: 'Tasmanian', label: 'Locally owned and operated' },
		{ icon: ShieldCheck, value: 'CEC', unit: 'accredited', label: 'Fully qualified install team' },
		{ icon: Wrench, value: '10-yr', unit: 'warranty', label: 'On workmanship, every install' }
	];

	const moreServices = [
		{
			icon: CalendarCheck,
			title: 'Maintenance Plans',
			body: 'Scheduled cleaning and health checks to keep output high.',
			href: '/maintenance-plans'
		},
		{
			icon: BatteryCharging,
			title: 'Battery Storage',
			body: 'Store your daytime solar and use it after dark.',
			href: '/battery-storage'
		},
		{
			icon: PlugZap,
			title: 'EV Charging',
			body: 'Charge your car from your own roof.',
			href: '/ev-charging-solar'
		},
		{
			icon: Power,
			title: 'Off-Grid Solar',
			body: 'Independent systems for remote and rural properties.',
			href: '/off-grid-solar-tasmania'
		}
	];

	const testimonials = [
		{
			name: 'Karen Trousselot',
			date: 'Jan 2024',
			headline: 'Professional service',
			text: 'The Maximum Solar team were very professional to deal with, fast turn around times with solution proposal, quotation, scheduling the job and implementing the solar system. Very happy with the product and the business dealings.'
		},
		{
			name: 'Denis Mayne',
			date: 'Jan 2024',
			headline: 'Maximum Solar 5 stars',
			text: 'They gave me the correct information required to make a decision. I have replaced my old system with a 13.2KW system and battery system. This was completed in a full day by their installation crew, everyone in the crew knew their skill.'
		},
		{
			name: 'Hamish Brass',
			date: 'Dec 2023',
			headline: 'Exactly what I needed',
			text: 'Super friendly and helpful team. Knowledgeable and communicated every detail well. Highly recommend.'
		},
		{
			name: 'Chitti Lardi',
			date: 'Dec 2023',
			headline: 'Great team. Fantastic service',
			text: 'Antonio and his team are so professional and easy to work with. Squeezed us in before Chrissie and now we don’t even have to use the electrical system for hot water with all the sunshine we’re having.'
		},
		{
			name: 'Matthew Adams',
			date: 'Jan 2024',
			headline: 'A great experience',
			text: 'Found them to be very professional and easy to deal with. Recommend these guys for anyone going down this path.'
		},
		{
			name: 'Monica Bianchi',
			date: 'Dec 2023',
			headline: 'Above and beyond',
			text: 'The staff are friendly and genuine, and they went above and beyond to get me locked in before the New Year. Definitely going to recommend you to anyone I know that might be interested in solar.'
		},
		{
			name: 'Andras',
			date: 'Dec 2023',
			headline: 'Easy and smooth process',
			text: 'They have been very professional with a good knowledge. The process was very smooth, it was easy to communicate. I’d highly recommend.'
		},
		{
			name: 'Lyn',
			date: 'Dec 2023',
			headline: 'Couldn’t be happier',
			text: 'We went through Maximum Solar after a friends recommendation. We upgraded our old system to a bigger one and we couldn’t be happier with the whole process.'
		}
	];
	const rowA = testimonials.slice(0, 4);
	const rowB = testimonials.slice(4);

	const faqs = [
		{
			q: 'How do I know if my roof is suitable for solar panels?',
			a: 'Ideally you want a roof that receives ample sunlight throughout the day. In Tasmania, north-facing roofs are optimal, but east and west-facing roofs can also be effective. Maximum Solar conducts thorough site assessments to evaluate your roof’s suitability.'
		},
		{
			q: 'How long do solar panels last?',
			a: 'High-quality solar panels typically have a lifespan of 25–30 years. Maximum Solar uses tier 1 panels designed to withstand Tasmania’s varied weather, including strong winds and hail.'
		},
		{
			q: 'What maintenance does a solar system need?',
			a: 'Very little — but periodic inspections and cleaning keep output high. Our maintenance plans take care of it for you.'
		}
	];

	// ---------- Foundations ----------
	const goldScale = [
		['50', '#FFF8E6'],
		['100', '#FFEDC2'],
		['200', '#FFE39A'],
		['300', '#FFD976'],
		['400', '#FFC640'],
		['500', '#F2A91A'],
		['600', '#D98E0B'],
		['700', '#A86A06']
	];
	const inkScale = [
		['950', '#0A0A0B', 'Page'],
		['900', '#111113', 'Raised section'],
		['850', '#161618', 'Card'],
		['800', '#1C1C1F', 'Input'],
		['700', '#2A2A2E', 'Border'],
		['600', '#3A3A3F', 'Muted']
	];
	const radii = [
		{ name: 'inner', px: '16px', css: 'var(--ds-radius-inner)', use: 'Images & items inside cards' },
		{ name: 'card', px: '24px', css: 'var(--ds-radius-card)', use: 'Cards, media, menus' },
		{ name: 'panel', px: '32px', css: 'var(--ds-radius-panel)', use: 'Light sections, CTA, footer' },
		{ name: 'control', px: 'pill', css: 'var(--ds-radius-control)', use: 'Buttons, inputs, nav, chips' }
	];
</script>

<Seo
	title="Design preview | Maximum Solar"
	description="Internal preview of the Maximum Solar design system refresh."
	index={false}
/>

<svelte:head>
	<link rel="preload" as="image" href="/videos/design-test/hero-poster.jpg" />
</svelte:head>

<div class="ds min-h-screen overflow-x-clip" id="top">
	<DsNav heroLogo />

	<!-- ============================ HERO ============================ -->
	<section class="relative isolate flex min-h-[86svh] items-end overflow-hidden">
		<!-- Poster sits underneath so first paint is instant; video fades in once playing -->
		<picture class="absolute inset-0 -z-20">
			<source media="(max-aspect-ratio: 4/5)" srcset="/videos/design-test/hero-poster-portrait.jpg" />
			<img
				src="/videos/design-test/hero-poster.jpg"
				alt=""
				class="h-full w-full object-cover"
				fetchpriority="high"
			/>
		</picture>
		<video
			bind:this={heroVideo}
			muted
			loop
			playsinline
			preload="metadata"
			aria-hidden="true"
			onplay={() => (heroPlaying = true)}
			onpause={() => (heroPlaying = false)}
			class="absolute inset-0 -z-10 h-full w-full object-cover transition-opacity duration-1000 {heroPlaying
				? 'opacity-100'
				: 'opacity-0'}"
		>
			<source src="/videos/design-test/hero-portrait.mp4" type="video/mp4" media="(max-aspect-ratio: 4/5)" />
			<source src="/videos/design-test/hero-landscape.mp4" type="video/mp4" />
		</video>

		<!-- Legibility layers -->
		<div class="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/45 to-black/10"></div>
		<div class="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-[var(--ds-ink-950)] via-[var(--ds-ink-950)]/60 to-transparent"></div>

		<!-- Big hanging logo: homepage hero only -->
		<a href="#top" class="absolute top-3 left-3 z-10 sm:top-4 sm:left-6 lg:left-10" aria-label="Maximum Solar home">
			<enhanced:img
				src="/src/lib/assets/images/logo-black.png"
				alt="Maximum Solar"
				class="h-24 w-24 drop-shadow-[0_10px_30px_rgb(0_0_0/0.6)] sm:h-32 sm:w-32 lg:h-36 lg:w-36"
			/>
		</a>

		<div class="relative mx-auto w-full max-w-7xl px-6 pt-36 pb-36 sm:pb-40 lg:px-10">
			<div class="max-w-3xl">
				<p class="ds-eyebrow" use:reveal>100% Tasmanian owned & operated</p>
				<h1 class="ds-display mt-6 text-white" use:reveal={REVEAL.lede}>
					Be the Change.<br /><span class="ds-text-gold">Save the Change.</span>
				</h1>
				<p class="ds-lead mt-6 max-w-xl text-zinc-200" use:reveal={REVEAL.lede * 2}>
					High quality solar and battery installations for Australian properties — designed, installed
					and looked after by a local Tasmanian team.
				</p>
				<div class="mt-10 flex flex-col gap-3 sm:flex-row" use:reveal={REVEAL.lede * 3}>
					<a href="#quote" class="ds-btn ds-btn-gold ds-btn-lg">
						Get a free quote <ArrowRight class="size-5" />
					</a>
					<a href="#about" class="ds-btn ds-btn-ghost ds-btn-lg">
						<Play class="size-4 fill-current" /> See how it works
					</a>
				</div>
				<ul class="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-300" use:reveal={REVEAL.lede * 4}>
					{#each ['CEC-accredited installers', 'Tier 1 products', '10-year workmanship warranty'] as t (t)}
						<li class="flex items-center gap-2">
							<CheckCircle2 class="size-4 text-[var(--ds-gold-400)]" />{t}
						</li>
					{/each}
				</ul>
			</div>
		</div>

		<!-- Project caption + motion control -->
		<div class="absolute right-3 bottom-28 flex items-center gap-2 sm:right-6 lg:right-10">
			<div class="ds-glass hidden items-center gap-3 rounded-full py-1.5 pr-4 pl-1.5 md:flex">
				<span class="ds-chip !h-8 !w-8 !rounded-full"><MapPin class="size-4" /></span>
				<span class="text-xs leading-tight">
					<span class="block font-semibold text-white">Collins St, Hobart CBD</span>
					<span class="text-zinc-400">Commercial rooftop install</span>
				</span>
			</div>
			<button
				type="button"
				onclick={toggleHero}
				class="ds-btn ds-btn-ghost ds-btn-sm ds-btn-icon !w-10"
				aria-label={heroPlaying ? 'Pause background video' : 'Play background video'}
			>
				{#if heroPlaying}<Pause class="size-4" />{:else}<Play class="size-4" />{/if}
			</button>
		</div>
	</section>

	<!-- ============================ STATS ============================ -->
	<section class="relative z-10 mx-auto -mt-20 max-w-7xl px-6 lg:px-10">
		<div class="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
			{#each stats as s, i (s.label)}
				<div class="ds-card p-5 sm:p-6" use:reveal={stagger(i)}>
					<span class="ds-chip ds-chip-gold"><s.icon class="size-5" /></span>
					<p class="mt-6 flex flex-wrap items-baseline gap-x-2">
						<span class="font-heading ds-text-gold text-4xl whitespace-nowrap sm:text-5xl">{s.value}</span>
						<span class="text-sm font-semibold text-white">{s.unit}</span>
					</p>
					<p class="mt-1 text-sm text-zinc-400">{s.label}</p>
				</div>
			{/each}
		</div>
	</section>

	<!-- ============================ SERVICES ============================ -->
	<section class="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-10">
		<div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
			<div class="max-w-2xl" use:reveal>
				<p class="ds-eyebrow">What we do</p>
				<h2 class="ds-h2 mt-5 text-white">Solar for every Tasmanian roof — home or business</h2>
			</div>
			<p class="max-w-md text-zinc-400" use:reveal={REVEAL.lede}>
				We use only tier 1 products known for their quality, reliability and efficiency, backed by
				exceptional warranties for long-term peace of mind.
			</p>
		</div>

		<div class="mt-12 grid gap-4 lg:grid-cols-2">
			{#each [{ title: 'Residential Solar', body: 'Panels, batteries and inverters sized to your home and the way you use power.', href: '/residential-solar', img: 'res' }, { title: 'Commercial Solar', body: 'Large, commercial grade installations to subsidise your business expenses and keep you running, for longer.', href: '/commercial-solar', img: 'com' }] as card, i (card.href)}
				<a
					href={card.href}
					class="group relative block aspect-[4/3] overflow-hidden rounded-[var(--ds-radius-card)] sm:aspect-[16/11]"
					use:reveal={stagger(i)}
				>
					{#if card.img === 'res'}
						<enhanced:img
							src="/src/lib/assets/images/residential-solar-2.jpg"
							alt="Solar panels on a Tasmanian home"
							class="ds-zoom absolute inset-0 h-full w-full object-cover"
						/>
					{:else}
						<enhanced:img
							src="/src/lib/assets/images/commercial-solar-2.jpg"
							alt="Commercial rooftop solar installation"
							class="ds-zoom absolute inset-0 h-full w-full object-cover"
						/>
					{/if}
					<div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/0"></div>
					<div class="absolute inset-0 rounded-[inherit] ring-1 ring-white/10 ring-inset"></div>
					<div class="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 sm:p-8">
						<div>
							<h3 class="ds-h2 text-white">{card.title}</h3>
							<p class="mt-3 max-w-md text-zinc-300">{card.body}</p>
						</div>
						<span class="ds-arrow !h-12 !w-12"><ArrowRight class="size-5" /></span>
					</div>
				</a>
			{/each}
		</div>

		<div class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
			{#each moreServices as s, i (s.href)}
				<a href={s.href} class="group ds-card ds-card-hover flex flex-col p-6" use:reveal={stagger(i)}>
					<span class="ds-chip ds-chip-gold"><s.icon class="size-5" /></span>
					<h3 class="ds-h3 mt-8 text-white">{s.title}</h3>
					<p class="mt-2 flex-1 text-sm text-zinc-400">{s.body}</p>
					<span class="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ds-gold-300)]">
						Learn more <ArrowRight class="size-4 transition-transform group-hover:translate-x-1" />
					</span>
				</a>
			{/each}
		</div>
	</section>

	<!-- ============================ VIDEO FEATURE ============================ -->
	<section id="about" class="relative bg-[var(--ds-ink-900)] py-24 sm:py-32">
		<div class="ds-dots pointer-events-none absolute inset-0 opacity-60"></div>
		<div class="relative mx-auto max-w-7xl px-6 lg:px-10">
			<div class="mx-auto max-w-3xl text-center" use:reveal>
				<p class="ds-eyebrow">Locally owned</p>
				<h2 class="ds-h2 mt-5 text-white">
					100% Tasmanian <span class="ds-text-gold">owned and operated.</span>
				</h2>
				<p class="ds-lead mx-auto mt-6 max-w-2xl text-zinc-400">
					A mission driven company providing exceptional solar energy solutions to the people of
					Tasmania and Australia — peace of mind and high quality installs that cut both your bills
					and your carbon footprint.
				</p>
			</div>

			<div class="relative mx-auto mt-14 max-w-6xl" use:reveal={REVEAL.lede}>
				<div class="ds-glow -inset-x-10 -inset-y-16 opacity-50"></div>
				<div
					class="relative aspect-video overflow-hidden rounded-[var(--ds-radius-panel)] bg-black shadow-[0_40px_80px_-40px_rgb(0_0_0/0.9)]"
				>
					<video
						bind:this={promoVideo}
						src="/videos/residential-solar.mp4"
						poster="/videos/design-test/residential-poster.jpg"
						preload="none"
						playsinline
						controls={promoStarted}
						class="h-full w-full object-cover"
					>
						<track kind="captions" />
					</video>
					{#if !promoStarted}
						<button
							type="button"
							onclick={playPromo}
							class="group absolute inset-0 grid place-items-center bg-black/30 transition hover:bg-black/20"
							aria-label="Play video"
						>
							<span
								class="ds-btn ds-btn-gold !h-20 !w-20 !p-0 group-hover:shadow-[0_0_40px_-4px_rgb(255_198_64/0.6)] sm:!h-24 sm:!w-24"
							>
								<Play class="size-8 translate-x-0.5 fill-current" />
							</span>
						</button>
					{/if}
				</div>
			</div>
		</div>
	</section>

	<!-- ============================ MISSION ============================ -->
	<section class="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-10">
		<div class="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
			<div class="relative" use:reveal>
				<div class="overflow-hidden rounded-[var(--ds-radius-card)] ring-1 ring-white/10">
					<enhanced:img
						src="/src/lib/assets/images/mission.web.jpg"
						alt="Patrick Bass and Antonio Macri in front of the Maximum Solar vans"
						class="aspect-[4/5] w-full object-cover"
						loading="lazy"
					/>
				</div>
				<figure class="ds-glass absolute -right-2 -bottom-8 max-w-xs rounded-[var(--ds-radius-card)] p-5 sm:-right-8">
					<blockquote class="text-sm leading-relaxed text-zinc-200">
						“We take pride in using only the best tier 1 products for our solar installations.”
					</blockquote>
					<figcaption class="mt-3 text-xs font-semibold tracking-wide text-[var(--ds-gold-300)] uppercase">
						Maximum Solar
					</figcaption>
				</figure>
			</div>
			<div use:reveal={REVEAL.lede}>
				<p class="ds-eyebrow">Our mission</p>
				<h2 class="ds-h2 mt-5 text-white">Run by long time Tassie locals</h2>
				<p class="ds-lead mt-6 text-zinc-300">
					Patrick Bass and Antonio Macri bring experience and knowledge into Tasmania’s energy
					industry.
				</p>
				<div class="mt-6 space-y-4 text-zinc-400">
					<p>
						With 13 years industry experience, the team at Maximum Solar are committed to providing
						long lasting, high quality service and products to the people of Tasmania.
					</p>
					<p>
						As a locally owned and operated Tasmanian company with offices in Hobart and Launceston,
						our mission is to provide exceptional solar energy solutions to the local community
						statewide and to the rest of Australia.
					</p>
				</div>
				<div class="mt-10 flex flex-col gap-3 sm:flex-row">
					<a href="#quote" class="ds-btn ds-btn-gold">Get a quote <ArrowRight class="size-4" /></a>
					<a href="/the-process" class="ds-btn ds-btn-ghost">Our process</a>
				</div>
			</div>
		</div>
	</section>

	<!-- ============================ LIGHT SECTION ============================ -->
	<div class="px-2 sm:px-3">
		<section class="ds-light px-4 py-20 sm:px-8 sm:py-28">
			<div class="mx-auto max-w-7xl lg:px-4">
				<div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-end" use:reveal>
					<div class="max-w-2xl">
						<p class="ds-eyebrow ds-eyebrow-dark">Our work</p>
						<h2 class="ds-h2 mt-5">Our installations</h2>
					</div>
					<a href="/residential-solar" class="ds-btn ds-btn-ink self-start lg:self-auto"
						>See more projects <ArrowRight class="size-4" /></a
					>
				</div>

				<div class="mt-12 grid auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] lg:grid-cols-4 lg:gap-4">
					<div class="group col-span-2 row-span-2 overflow-hidden rounded-[var(--ds-radius-card)]" use:reveal>
						<enhanced:img src="/src/lib/assets/images/installations/installation1.jpeg" alt="Solar installation" class="ds-zoom h-full w-full object-cover" loading="lazy" />
					</div>
					<div class="group overflow-hidden rounded-[var(--ds-radius-card)]" use:reveal={stagger(1)}>
						<enhanced:img src="/src/lib/assets/images/installations/installation2.jpeg" alt="Solar installation" class="ds-zoom h-full w-full object-cover" loading="lazy" />
					</div>
					<div class="group overflow-hidden rounded-[var(--ds-radius-card)]" use:reveal={stagger(2)}>
						<enhanced:img src="/src/lib/assets/images/installations/installation3.jpeg" alt="Solar installation" class="ds-zoom h-full w-full object-cover" loading="lazy" />
					</div>
					<div class="group overflow-hidden rounded-[var(--ds-radius-card)]" use:reveal={stagger(3)}>
						<enhanced:img src="/src/lib/assets/images/installations/installation4.jpeg" alt="Solar installation" class="ds-zoom h-full w-full object-cover" loading="lazy" />
					</div>
					<div class="group overflow-hidden rounded-[var(--ds-radius-card)]" use:reveal={stagger(4)}>
						<enhanced:img src="/src/lib/assets/images/installations/installation5.jpeg" alt="Solar installation" class="ds-zoom h-full w-full object-cover" loading="lazy" />
					</div>
				</div>

				<div class="mt-16 border-t border-black/10 pt-10">
					<p class="text-center text-xs font-semibold tracking-[0.14em] text-zinc-500 uppercase">
						Tier 1 brands we install
					</p>
					<div class="mt-8 grid grid-cols-3 items-center gap-x-8 gap-y-6 sm:grid-cols-6">
						<enhanced:img src="/src/lib/assets/images/logos/tindo.png" alt="Tindo Solar" class="mx-auto max-h-12 w-auto object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0" />
						<enhanced:img src="/src/lib/assets/images/logos/trina.png" alt="Trina Solar" class="mx-auto max-h-12 w-auto object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0" />
						<enhanced:img src="/src/lib/assets/images/logos/fronius.jpg" alt="Fronius" class="mx-auto max-h-12 w-auto object-contain opacity-70 mix-blend-multiply grayscale transition hover:opacity-100 hover:grayscale-0" />
						<enhanced:img src="/src/lib/assets/images/logos/sungrow.jpg" alt="Sungrow" class="mx-auto max-h-12 w-auto object-contain opacity-70 mix-blend-multiply grayscale transition hover:opacity-100 hover:grayscale-0" />
						<enhanced:img src="/src/lib/assets/images/logos/powerwall.png" alt="Tesla Powerwall" class="mx-auto max-h-12 w-auto object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0" />
						<enhanced:img src="/src/lib/assets/images/logos/sma.png" alt="SMA" class="mx-auto max-h-12 w-auto object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0" />
					</div>
				</div>
			</div>
		</section>
	</div>

	<!-- ============================ TESTIMONIALS ============================ -->
	<section class="py-24 sm:py-32">
		<div class="mx-auto max-w-3xl px-6 text-center" use:reveal>
			<p class="ds-eyebrow">Reviews</p>
			<h2 class="ds-h2 mt-5 text-white">What our customers say</h2>
			<div class="mt-5 flex items-center justify-center gap-1">
				{#each Array(5) as _, i (i)}<Star class="size-5 fill-[var(--ds-gold-400)] text-[var(--ds-gold-400)]" />{/each}
			</div>
		</div>

		<div class="mt-14 grid gap-4">
			{#each [{ row: rowA, reverse: false }, { row: rowB, reverse: true }] as { row, reverse }, r (r)}
				<div class="ds-marquee overflow-hidden">
					<div class="ds-marquee-track gap-4 {reverse ? 'ds-reverse' : ''}" style="--ds-marquee-duration: {r ? 80 : 70}s">
						{#each [...row, ...row] as t, i (i)}
							<figure
								class="ds-card w-[19rem] shrink-0 p-6 sm:w-[24rem]"
								aria-hidden={i >= row.length ? 'true' : undefined}
							>
								<div class="flex gap-0.5">
									{#each Array(5) as _, s (s)}<Star class="size-4 fill-[var(--ds-gold-400)] text-[var(--ds-gold-400)]" />{/each}
								</div>
								<p class="mt-4 font-semibold text-white">{t.headline}</p>
								<blockquote class="mt-2 line-clamp-4 text-sm leading-relaxed text-zinc-400">{t.text}</blockquote>
								<figcaption class="mt-5 flex items-center gap-3">
									<span class="ds-chip !h-9 !w-9 !rounded-full text-sm font-bold">{t.name[0]}</span>
									<span class="text-sm">
										<span class="block font-semibold text-white">{t.name}</span>
										<span class="text-zinc-500">{t.date}</span>
									</span>
								</figcaption>
							</figure>
						{/each}
					</div>
				</div>
			{/each}
		</div>
	</section>

	<!-- ============================ FOUNDATIONS ============================ -->
	<section id="foundations" class="border-t border-white/8 bg-[var(--ds-ink-900)] py-24 sm:py-32">
		<div class="mx-auto max-w-7xl px-6 lg:px-10">
			<div class="max-w-3xl" use:reveal>
				<p class="ds-eyebrow">Design system</p>
				<h2 class="ds-h2 mt-5 text-white">Foundations</h2>
				<p class="ds-lead mt-5 text-zinc-400">
					The building blocks behind the page above. These replace the 360 hard-coded gold values and
					13 different corner radii on the current site.
				</p>
			</div>

			<!-- Colour -->
			<div class="mt-16 grid gap-10 lg:grid-cols-12">
				<div class="lg:col-span-3">
					<h3 class="ds-h3 text-white">Colour</h3>
					<p class="mt-2 text-sm text-zinc-400">
						Brand gold stays <code class="text-[var(--ds-gold-300)]">#FFC640</code>. The scale around
						it creates the gradients. Neutrals are one warm-black “ink” scale (no more mixed
						gray/zinc), with a warm off-white “paper” for light sections.
					</p>
				</div>
				<div class="grid gap-6 lg:col-span-9">
					<div class="grid grid-cols-4 gap-2 sm:grid-cols-8">
						{#each goldScale as [n, hex] (n)}
							<div>
								<div
									class="h-16 rounded-[var(--ds-radius-inner)] ring-1 ring-white/10 {n === '400' ? 'ring-2 ring-white/60' : ''}"
									style="background:{hex}"
								></div>
								<p class="mt-2 text-xs font-semibold text-white">gold-{n}</p>
								<p class="text-xs text-zinc-500">{hex}</p>
							</div>
						{/each}
					</div>
					<div class="grid grid-cols-3 gap-2 sm:grid-cols-6">
						{#each inkScale as [n, hex, use] (n)}
							<div>
								<div class="h-16 rounded-[var(--ds-radius-inner)] ring-1 ring-white/10" style="background:{hex}"></div>
								<p class="mt-2 text-xs font-semibold text-white">ink-{n}</p>
								<p class="text-xs text-zinc-500">{hex} · {use}</p>
							</div>
						{/each}
					</div>
					<div class="grid grid-cols-3 gap-2 sm:grid-cols-6">
						{#each [['paper', '#F7F6F2'], ['paper-2', '#EEECE6']] as [n, hex] (n)}
							<div>
								<div class="h-16 rounded-[var(--ds-radius-inner)]" style="background:{hex}"></div>
								<p class="mt-2 text-xs font-semibold text-white">{n}</p>
								<p class="text-xs text-zinc-500">{hex}</p>
							</div>
						{/each}
						<div class="col-span-2 sm:col-span-4">
							<div class="h-16 rounded-[var(--ds-radius-inner)]" style="background:var(--ds-gold-gradient)"></div>
							<p class="mt-2 text-xs font-semibold text-white">gold-gradient · buttons</p>
							<p class="text-xs text-zinc-500">#FFD25A → #FFC640 → #F5B428, across (never top to bottom)</p>
						</div>
					</div>
				</div>
			</div>

			<!-- Gold: before / after -->
			<div class="mt-20 grid gap-10 lg:grid-cols-12">
				<div class="lg:col-span-3">
					<h3 class="ds-h3 text-white">Premium gold</h3>
					<p class="mt-2 text-sm text-zinc-400">
						A subtle gradient that runs across the button, never top to bottom, so it stays
						flat. A soft glow appears on hover only. Hover the buttons.
					</p>
				</div>
				<div class="grid gap-4 sm:grid-cols-2 lg:col-span-9">
					<div class="ds-card p-6">
						<p class="text-xs font-semibold tracking-[0.14em] text-zinc-500 uppercase">Current</p>
						<div class="mt-6 flex flex-wrap items-center gap-4">
							<span class="rounded-full bg-[#FFC640] px-8 py-4 font-medium text-black">Get a quote</span>
							<span class="rounded-full bg-[#FFC640] p-2"><Phone class="h-6 w-6 fill-black text-black" /></span>
						</div>
						<p class="font-heading mt-6 text-4xl text-[#FFC640]">Save the Change.</p>
					</div>
					<div class="ds-card relative overflow-hidden p-6">
						<div class="ds-glow -top-20 -right-20 h-56 w-56 opacity-50"></div>
						<p class="relative text-xs font-semibold tracking-[0.14em] text-[var(--ds-gold-300)] uppercase">New</p>
						<div class="relative mt-6 flex flex-wrap items-center gap-4">
							<a href="#quote" class="ds-btn ds-btn-gold ds-btn-lg">Get a quote <ArrowRight class="size-5" /></a>
							<span class="ds-chip ds-chip-gold"><Phone class="size-5" /></span>
						</div>
						<p class="font-heading ds-text-gold relative mt-6 text-4xl">Save the Change.</p>
					</div>
				</div>
			</div>

			<!-- Radius -->
			<div class="mt-20 grid gap-10 lg:grid-cols-12">
				<div class="lg:col-span-3">
					<h3 class="ds-h3 text-white">Radius</h3>
					<p class="mt-2 text-sm text-zinc-400">
						Four steps replace thirteen. Anything nested uses the next step down, so corners stay
						concentric.
					</p>
				</div>
				<div class="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-9">
					{#each radii as r (r.name)}
						<div>
							<div
								class="grid h-28 place-items-center bg-[var(--ds-ink-800)] ring-1 ring-[rgb(255_198_64/0.35)]"
								style="border-radius:{r.css}"
							>
								<span class="font-heading ds-text-gold text-2xl">{r.px}</span>
							</div>
							<p class="mt-3 text-sm font-semibold text-white">--ds-radius-{r.name}</p>
							<p class="text-xs text-zinc-500">{r.use}</p>
						</div>
					{/each}
				</div>
			</div>

			<!-- Type -->
			<div class="mt-20 grid gap-10 lg:grid-cols-12">
				<div class="lg:col-span-3">
					<h3 class="ds-h3 text-white">Type</h3>
					<p class="mt-2 text-sm text-zinc-400">
						Anton for headings, Open Sans for body (now actually loaded). A real scale replaces
						<code class="text-zinc-300">text-7xl</code> on every heading.
					</p>
				</div>
				<div class="ds-card divide-y divide-white/8 lg:col-span-9">
					{#each [{ cls: 'ds-display', label: 'Display · 48–96px', text: 'Be the Change.' }, { cls: 'ds-h1', label: 'H1 · 40–72px', text: 'Commercial Solar' }, { cls: 'ds-h2', label: 'H2 · 32–52px', text: 'What our customers say' }, { cls: 'ds-h3', label: 'H3 · 22–28px', text: 'Battery Storage' }] as t (t.cls)}
						<div class="flex flex-col gap-2 p-6 sm:flex-row sm:items-baseline sm:gap-8">
							<span class="w-40 shrink-0 text-xs text-zinc-500">{t.label}</span>
							<span class="{t.cls} text-white">{t.text}</span>
						</div>
					{/each}
					<div class="flex flex-col gap-2 p-6 sm:flex-row sm:items-baseline sm:gap-8">
						<span class="w-40 shrink-0 text-xs text-zinc-500">Lead · 17–20px</span>
						<span class="ds-lead text-zinc-300">High quality solar and battery installations for Australian properties.</span>
					</div>
					<div class="flex flex-col gap-2 p-6 sm:flex-row sm:items-baseline sm:gap-8">
						<span class="w-40 shrink-0 text-xs text-zinc-500">Body · 16px</span>
						<span class="text-zinc-400">With 13 years industry experience, the team at Maximum Solar are committed to providing long lasting, high quality service.</span>
					</div>
					<div class="flex flex-col gap-2 p-6 sm:flex-row sm:items-center sm:gap-8">
						<span class="w-40 shrink-0 text-xs text-zinc-500">Eyebrow</span>
						<span><span class="ds-eyebrow">Section label</span></span>
					</div>
				</div>
			</div>

			<!-- Buttons -->
			<div class="mt-20 grid gap-10 lg:grid-cols-12">
				<div class="lg:col-span-3">
					<h3 class="ds-h3 text-white">Buttons</h3>
					<p class="mt-2 text-sm text-zinc-400">
						Gold is reserved for the primary action. Ghost for secondary on dark, ink on light.
						All are flat pills with a soft gold glow on hover.
					</p>
				</div>
				<div class="grid gap-4 lg:col-span-9">
					<div class="ds-card flex flex-wrap items-center gap-3 p-6">
						<button class="ds-btn ds-btn-gold ds-btn-lg">Large <ArrowRight class="size-5" /></button>
						<button class="ds-btn ds-btn-gold">Default</button>
						<button class="ds-btn ds-btn-gold ds-btn-sm">Small</button>
						<button class="ds-btn ds-btn-gold ds-btn-icon" aria-label="Call"><Phone class="size-5" /></button>
						<button class="ds-btn ds-btn-gold" disabled>Disabled</button>
					</div>
					<div class="ds-card flex flex-wrap items-center gap-3 p-6">
						<button class="ds-btn ds-btn-ghost ds-btn-lg"><Play class="size-4 fill-current" /> Ghost large</button>
						<button class="ds-btn ds-btn-ghost">Ghost</button>
						<button class="ds-btn ds-btn-ghost ds-btn-sm">Ghost small</button>
						<span class="ds-arrow"><ArrowRight class="size-5" /></span>
					</div>
					<div class="ds-light flex flex-wrap items-center gap-3 !rounded-[var(--ds-radius-card)] p-6">
						<button class="ds-btn ds-btn-ink ds-btn-lg">Ink large <ArrowRight class="size-5" /></button>
						<button class="ds-btn ds-btn-ink">Ink</button>
						<button class="ds-btn ds-btn-gold">Gold on light</button>
					</div>
				</div>
			</div>

			<!-- Cards -->
			<div class="mt-20 grid gap-10 lg:grid-cols-12">
				<div class="lg:col-span-3">
					<h3 class="ds-h3 text-white">Cards</h3>
					<p class="mt-2 text-sm text-zinc-400">
						One flat, borderless surface. Interactive cards glow softly on hover; a featured card
						adds a soft light. Card icons use the button gradient.
					</p>
				</div>
				<div class="grid gap-4 sm:grid-cols-3 lg:col-span-9">
					<div class="ds-card p-6">
						<span class="ds-chip ds-chip-gold"><ShieldCheck class="size-5" /></span>
						<p class="mt-6 font-semibold text-white">Default</p>
						<p class="mt-1 text-sm text-zinc-400">Static content, lists, stats.</p>
					</div>
					<a href="#foundations" class="group ds-card ds-card-hover p-6">
						<span class="ds-chip ds-chip-gold"><Wrench class="size-5" /></span>
						<p class="mt-6 font-semibold text-white">Interactive</p>
						<p class="mt-1 text-sm text-zinc-400">Hover me: soft gold glow.</p>
					</a>
					<div class="ds-card relative overflow-hidden p-6">
						<div class="ds-glow -right-16 -bottom-16 h-48 w-48 opacity-60"></div>
						<span class="ds-chip ds-chip-gold relative"><Award class="size-5" /></span>
						<p class="relative mt-6 font-semibold text-white">Featured</p>
						<p class="relative mt-1 text-sm text-zinc-400">Recommended plan, key offer.</p>
					</div>
				</div>
			</div>

			<!-- Forms -->
			<div class="mt-20 grid gap-10 lg:grid-cols-12">
				<div class="lg:col-span-3">
					<h3 class="ds-h3 text-white">Forms</h3>
					<p class="mt-2 text-sm text-zinc-400">
						Pill inputs on an ink surface with a gold focus ring. Textareas use the card radius.
						(Demo only — not submitted.)
					</p>
				</div>
				<form class="ds-card grid gap-5 p-6 sm:grid-cols-2 sm:p-8 lg:col-span-9" onsubmit={(e) => e.preventDefault()}>
					<div>
						<label for="ds-name" class="ds-label">Full name</label>
						<input id="ds-name" class="ds-input" placeholder="Jane Citizen" autocomplete="off" />
					</div>
					<div>
						<label for="ds-email" class="ds-label">Email</label>
						<input id="ds-email" type="email" class="ds-input" placeholder="jane@example.com" autocomplete="off" />
					</div>
					<div>
						<label for="ds-phone" class="ds-label">Phone</label>
						<input id="ds-phone" type="tel" class="ds-input" placeholder="04xx xxx xxx" autocomplete="off" />
					</div>
					<div>
						<label for="ds-type" class="ds-label">I’m interested in</label>
						<select id="ds-type" class="ds-input">
							<option>Residential solar</option>
							<option>Commercial solar</option>
							<option>Battery storage</option>
							<option>Maintenance</option>
						</select>
					</div>
					<div class="sm:col-span-2">
						<label for="ds-msg" class="ds-label">Message</label>
						<textarea id="ds-msg" class="ds-input" placeholder="Tell us about your property…"></textarea>
					</div>
					<div class="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
						<p class="text-xs text-zinc-500">We’ll get back to you within one business day.</p>
						<button type="submit" class="ds-btn ds-btn-gold">Send enquiry <ArrowRight class="size-4" /></button>
					</div>
				</form>
			</div>

			<!-- Accordion -->
			<div class="mt-20 grid gap-10 lg:grid-cols-12">
				<div class="lg:col-span-3">
					<h3 class="ds-h3 text-white">Accordion</h3>
					<p class="mt-2 text-sm text-zinc-400">FAQ pattern: separate borderless rows that lift a shade when open.</p>
				</div>
				<div class="ds-accordion lg:col-span-9">
					{#each faqs as f, i (f.q)}
						<details open={i === 0}>
							<summary class="text-white">
								{f.q}
								<span class="ds-acc-icon"><Plus class="size-4" /></span>
							</summary>
							<p class="px-6 pb-6 text-zinc-400">{f.a}</p>
						</details>
					{/each}
				</div>
			</div>
		</div>
	</section>

	<!-- ============================ CTA BAND ============================ -->
	<section id="quote" class="px-2 py-16 sm:px-3 sm:py-24">
		<div
			class="relative mx-auto max-w-7xl overflow-hidden rounded-[var(--ds-radius-panel)] bg-[var(--ds-ink-850)] px-6 py-20 text-center shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_0_0_1px_rgb(255_255_255/0.08)] sm:px-12 sm:py-28"
			use:reveal
		>
			<div class="ds-dots pointer-events-none absolute inset-0"></div>
			<div class="ds-glow -bottom-56 left-1/2 h-[30rem] w-[60rem] -translate-x-1/2 opacity-80"></div>
			<div class="relative">
				<enhanced:img src="/src/lib/assets/images/design-test/lion-mark.png" alt="" class="mx-auto h-16 w-auto" />
				<h2 class="ds-h1 mx-auto mt-8 max-w-3xl text-white">
					Ready to <span class="ds-text-gold">make the switch?</span>
				</h2>
				<p class="ds-lead mx-auto mt-5 max-w-xl text-zinc-300">
					Get a free, no-obligation quote from a local Tasmanian team.
				</p>
				<div class="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
					<a href="/contact" class="ds-btn ds-btn-gold ds-btn-lg">Get a free quote <ArrowRight class="size-5" /></a>
					<a href="tel:1300457542" class="ds-btn ds-btn-ghost ds-btn-lg"><Phone class="size-4" /> 1300 457 542</a>
				</div>
			</div>
		</div>
	</section>

	<DsFooter />

	<!-- Preview marker -->
	<div class="ds-glass fixed bottom-3 left-3 z-40 flex items-center gap-1 rounded-full p-1 text-xs">
		<span class="flex items-center gap-1.5 px-2.5 font-semibold text-white">
			<span class="size-2 rounded-full bg-[var(--ds-gold-400)] shadow-[0_0_10px_var(--ds-gold-400)]"></span>
			Design preview
		</span>
		<a href="#top" class="rounded-full px-2.5 py-1.5 text-zinc-300 hover:bg-white/10 hover:text-white">Concept</a>
		<a href="#foundations" class="rounded-full px-2.5 py-1.5 text-zinc-300 hover:bg-white/10 hover:text-white">Foundations</a>
	</div>
</div>
