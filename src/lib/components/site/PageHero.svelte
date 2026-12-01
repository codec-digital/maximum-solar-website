<script lang="ts">
	import { onMount, type Snippet } from 'svelte';
	import type { Picture } from 'vite-imagetools';
	import { Pause, Play } from '@lucide/svelte';
	import { reveal, REVEAL } from '$lib/design-system/reveal';

	/**
	 * Inner-page hero (docs/redesign-plan.md §6). Same language as the homepage
	 * hero, shorter, and without the hanging logo (the nav carries the lion mark).
	 * Background is either an enhanced image or a muted looping video.
	 */
	let {
		eyebrow,
		title,
		lead,
		image,
		imageAlt = '',
		video,
		overlap = false,
		titleSize = 'display',
		compact = false,
		align = 'left',
		actions,
		children
	}: {
		eyebrow?: string;
		title: Snippet;
		lead?: string;
		image?: Picture | string;
		imageAlt?: string;
		video?: { src: string; poster: string };
		/** Leave room at the bottom for StatCards pulled up over the hero. */
		overlap?: boolean;
		/** 'h1' for long, sentence-length page titles. */
		titleSize?: 'display' | 'h1';
		/** Text-only header (no media): shorter, sits on the dotted page background. */
		compact?: boolean;
		align?: 'left' | 'center';
		actions?: Snippet;
		children?: Snippet;
	} = $props();

	let videoEl = $state<HTMLVideoElement>();
	let playing = $state(false);

	onMount(() => {
		if (!video) return;
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
			?.saveData;
		if (!reduce && !saveData) videoEl?.play().catch(() => {});
	});

	function toggle() {
		if (!videoEl) return;
		if (videoEl.paused) videoEl.play().catch(() => {});
		else videoEl.pause();
	}
</script>

<section
	class="relative isolate flex items-end overflow-hidden {compact ? 'min-h-0' : 'min-h-[72svh]'}"
>
	{#if video}
		<img
			src={video.poster}
			alt=""
			class="absolute inset-0 -z-20 h-full w-full object-cover"
			fetchpriority="high"
		/>
		<video
			bind:this={videoEl}
			src={video.src}
			muted
			loop
			playsinline
			preload="metadata"
			aria-hidden="true"
			onplay={() => (playing = true)}
			onpause={() => (playing = false)}
			class="absolute inset-0 -z-10 h-full w-full object-cover transition-opacity duration-1000 {playing
				? 'opacity-100'
				: 'opacity-0'}"
		></video>
	{:else if image}
		<enhanced:img
			src={image}
			alt={imageAlt}
			sizes="100vw"
			fetchpriority="high"
			class="absolute inset-0 -z-20 h-full w-full object-cover"
		/>
	{:else}
		<div class="ds-dots pointer-events-none absolute inset-0 -z-10 opacity-70"></div>
	{/if}

	<!-- Legibility layers -->
	<div class="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/50 to-black/15"></div>
	<div
		class="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-ink-950 via-ink-950/60 to-transparent"
	></div>

	<div
		class="relative mx-auto w-full max-w-7xl px-6 lg:px-10 {compact
			? 'pt-40 pb-14 sm:pt-44 sm:pb-16'
			: overlap
				? 'pt-36 pb-36 sm:pb-40'
				: 'pt-36 pb-20 sm:pb-24'}"
	>
		<div class={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
			{#if eyebrow}<p class="ds-eyebrow" use:reveal>{eyebrow}</p>{/if}
			<h1
				class="{titleSize === 'h1' ? 'ds-h1' : 'ds-display'} mt-6 text-white"
				use:reveal={REVEAL.lede}
			>{@render title()}</h1>
			{#if lead}
				<p
					class="ds-lead mt-6 max-w-2xl text-zinc-200 {align === 'center' ? 'mx-auto' : ''}"
					use:reveal={REVEAL.lede * 2}
				>
					{lead}
				</p>
			{/if}
			{#if actions}
				<div
					class="mt-10 flex flex-col gap-3 sm:flex-row {align === 'center'
						? 'items-center justify-center'
						: 'items-start'}"
					use:reveal={REVEAL.lede * 3}
				>
					{@render actions()}
				</div>
			{/if}
			{@render children?.()}
		</div>
	</div>

	{#if video}
		<button
			type="button"
			onclick={toggle}
			class="ds-btn ds-btn-ghost ds-btn-sm ds-btn-icon absolute right-3 !w-10 sm:right-6 lg:right-10 {overlap
				? 'bottom-28'
				: 'bottom-8'}"
			aria-label={playing ? 'Pause background video' : 'Play background video'}
		>
			{#if playing}<Pause class="size-4" />{:else}<Play class="size-4" />{/if}
		</button>
	{/if}
</section>
