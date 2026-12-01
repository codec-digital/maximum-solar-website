<script lang="ts">
	import { onMount } from 'svelte';
	import { fade } from 'svelte/transition';
	import { CheckCircle2, LoaderCircle, Pause, Play } from '@lucide/svelte';
	import StatCards from '$lib/components/site/StatCards.svelte';
	import ContactDialog from '$lib/components/home/ContactDialog.svelte';
	import { reveal, REVEAL } from '$lib/design-system/reveal';

	const trust = ['CEC-accredited installers', 'Tier 1 products', '10-year workmanship warranty'];

	let heroVideo = $state<HTMLVideoElement>();
	let heroPlaying = $state(false);
	// True from play() until frames are actually rendering (and again if it stalls to buffer).
	let heroLoading = $state(false);

	function playHero() {
		if (!heroVideo) return;
		heroLoading = true;
		heroVideo.play().catch(() => (heroLoading = false));
	}

	onMount(() => {
		// The video is decoration: skip it (poster only) for reduced motion, data saver,
		// or slow connections. preload="none" means nothing downloads until play().
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const connection = (
			navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }
		).connection;
		const slow = ['slow-2g', '2g', '3g'].includes(connection?.effectiveType ?? '');
		if (!reduce && !connection?.saveData && !slow) playHero();
	});

	function toggleHero() {
		if (!heroVideo) return;
		if (heroVideo.paused) playHero();
		else heroVideo.pause();
	}

	function scrollToAbout(event: MouseEvent) {
		event.preventDefault();
		document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
	}
</script>

<svelte:head>
	<link rel="preload" as="image" href="/videos/home/hero-loop-poster.jpg" />
</svelte:head>

<section class="relative isolate flex min-h-[86svh] items-end overflow-hidden">
	<!-- Poster underneath for an instant first paint; the drone loop fades in once playing -->
	<picture class="absolute inset-0 -z-20">
		<source media="(max-aspect-ratio: 4/5)" srcset="/videos/home/hero-loop-poster-portrait.jpg" />
		<img src="/videos/home/hero-loop-poster.jpg" alt="" class="h-full w-full object-cover" fetchpriority="high" />
	</picture>
	<video
		bind:this={heroVideo}
		muted
		loop
		playsinline
		preload="none"
		aria-hidden="true"
		onplay={() => (heroPlaying = true)}
		onplaying={() => (heroLoading = false)}
		onwaiting={() => (heroLoading = !heroVideo?.paused)}
		onpause={() => {
			heroPlaying = false;
			heroLoading = false;
		}}
		onerror={() => (heroLoading = false)}
		class="absolute inset-0 -z-10 h-full w-full object-cover transition-opacity duration-1000 {heroPlaying
			? 'opacity-100'
			: 'opacity-0'}"
	>
		<!-- AV1 first (smaller) where supported, H.264 fallback; portrait cut for phones -->
		<source
			src="/videos/home/hero-loop-900.av1.mp4"
			type='video/mp4; codecs="av01.0.08M.08"'
			media="(max-aspect-ratio: 4/5)"
		/>
		<source
			src="/videos/home/hero-loop-900.mp4"
			type="video/mp4"
			media="(max-aspect-ratio: 4/5)"
		/>
		<source src="/videos/home/hero-loop-1920.av1.mp4" type='video/mp4; codecs="av01.0.08M.08"' />
		<source src="/videos/home/hero-loop-1920.mp4" type="video/mp4" />
	</video>

	<!-- Legibility layers -->
	<div class="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/45 to-black/10"></div>
	<div
		class="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-ink-950 via-ink-950/60 to-transparent"
	></div>

	<!-- Big hanging logo: homepage only -->
	<a
		href="/"
		class="absolute top-3 left-3 z-10 sm:top-4 sm:left-6 lg:left-10"
		aria-label="Maximum Solar home"
	>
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
				High quality solar and battery installations for Australian properties. Designed, installed
				and looked after by a local Tasmanian team.
			</p>
			<div class="mt-10 flex flex-col items-start gap-3 sm:flex-row" use:reveal={REVEAL.lede * 3}>
				<ContactDialog variant="gold" label="Get a free quote" />
				<a href="#about" onclick={scrollToAbout} class="ds-btn ds-btn-ghost ds-btn-lg">
					<Play class="size-4 fill-current" /> See how it works
				</a>
			</div>
			<ul
				class="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-300"
				use:reveal={REVEAL.lede * 4}
			>
				{#each trust as t (t)}
					<li class="flex items-center gap-2">
						<CheckCircle2 class="size-4 text-gold-400" />{t}
					</li>
				{/each}
			</ul>
		</div>
	</div>

	<!-- Motion control -->
	<div class="absolute right-3 bottom-28 flex items-center gap-2 sm:right-6 lg:right-10">
		{#if heroLoading}
			<span
				transition:fade={{ duration: 200 }}
				class="ds-glass grid size-10 place-items-center rounded-full text-zinc-200"
				role="status"
			>
				<LoaderCircle class="size-4 animate-spin" />
				<span class="sr-only">Loading video</span>
			</span>
		{/if}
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

<!-- Stats, overlapping the hero -->
<StatCards />
