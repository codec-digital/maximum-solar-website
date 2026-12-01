<script lang="ts">
	import { slide } from 'svelte/transition';
	import { ChevronDown } from '@lucide/svelte';
	import { reveal, stagger } from '$lib/design-system/reveal';

	import i1 from '$lib/assets/images/installations/installation1.jpeg?enhanced';
	import i2 from '$lib/assets/images/installations/installation2.jpeg?enhanced';
	import i3 from '$lib/assets/images/installations/installation3.jpeg?enhanced';
	import i4 from '$lib/assets/images/installations/installation4.jpeg?enhanced';
	import i5 from '$lib/assets/images/installations/installation5.jpeg?enhanced';
	import i6 from '$lib/assets/images/installations/installation6.jpeg?enhanced';
	import i7 from '$lib/assets/images/installations/installation7.jpeg?enhanced';
	import i8 from '$lib/assets/images/installations/installation8.jpeg?enhanced';
	import i9 from '$lib/assets/images/installations/installation9.jpeg?enhanced';
	import i10 from '$lib/assets/images/installations/installation10.jpeg?enhanced';
	import i11 from '$lib/assets/images/installations/installation11.jpeg?enhanced';
	import i12 from '$lib/assets/images/installations/installation12.jpeg?enhanced';

	import tindo from '$lib/assets/images/logos/tindo.png?enhanced';
	import trina from '$lib/assets/images/logos/trina.png?enhanced';
	import fronius from '$lib/assets/images/logos/fronius.jpg?enhanced';
	import sungrow from '$lib/assets/images/logos/sungrow.jpg?enhanced';
	import powerwall from '$lib/assets/images/logos/powerwall.png?enhanced';
	import sma from '$lib/assets/images/logos/sma.png?enhanced';
	import approvedSeller from '$lib/assets/images/logos/approved-seller.jpg?enhanced';
	import cec from '$lib/assets/images/logos/CEC.jpg?enhanced';
	import sec from '$lib/assets/images/logos/SEC-member.png?enhanced';

	const featured = [i1, i2, i3, i4, i5];
	const rest = [i6, i7, i8, i9, i10, i11, i12];
	const brands = [
		{ src: tindo, alt: 'Tindo Solar' },
		{ src: trina, alt: 'Trina Solar' },
		{ src: fronius, alt: 'Fronius' },
		{ src: sungrow, alt: 'Sungrow' },
		{ src: powerwall, alt: 'Tesla Powerwall' },
		{ src: sma, alt: 'SMA' }
	];
	const accreditations = [
		{ src: approvedSeller, alt: 'Clean Energy Council Approved Seller' },
		{ src: cec, alt: 'Clean Energy Council Member' },
		{ src: sec, alt: 'Smart Energy Council Essential Member' }
	];

	let showAll = $state(false);
</script>

<div class="px-2 sm:px-3">
	<section class="ds-light px-4 py-20 sm:px-8 sm:py-28">
		<div class="mx-auto max-w-7xl lg:px-4">
			<div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-end" use:reveal>
				<div class="max-w-2xl">
					<p class="ds-eyebrow ds-eyebrow-dark">Our work</p>
					<h2 class="ds-h2 mt-5">Our installations</h2>
				</div>
				<button
					type="button"
					onclick={() => (showAll = !showAll)}
					aria-expanded={showAll}
					aria-controls="all-installations"
					class="ds-btn ds-btn-ink self-start lg:self-auto"
				>
					{showAll ? 'Show fewer' : 'View all installations'}
					<ChevronDown class="size-4 transition-transform duration-300 {showAll ? 'rotate-180' : ''}" />
				</button>
			</div>

			<div
				class="mt-12 grid auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] lg:grid-cols-4 lg:gap-4"
			>
				{#each featured as src, i (i)}
					<div
						class="group overflow-hidden rounded-card {i === 0 ? 'col-span-2 row-span-2' : ''}"
						use:reveal={stagger(i)}
					>
						<enhanced:img
							{src}
							alt="Solar installation {i + 1}"
							sizes={i === 0 ? '(min-width: 1024px) 640px, 100vw' : '(min-width: 1024px) 320px, 50vw'}
							class="ds-zoom h-full w-full object-cover"
							loading="lazy"
						/>
					</div>
				{/each}
			</div>

			{#if showAll}
				<div
					id="all-installations"
					transition:slide={{ duration: 450 }}
					class="grid auto-rows-[11rem] grid-cols-2 gap-3 pt-3 sm:auto-rows-[14rem] lg:grid-cols-4 lg:gap-4 lg:pt-4"
				>
					{#each rest as src, i (i)}
						<!-- 7 photos: one large, four small, two wide, so every row fills -->
						<div
							class="group overflow-hidden rounded-card {i === 0
								? 'col-span-2 row-span-2'
								: i >= 5
									? 'col-span-2'
									: ''}"
						>
							<enhanced:img
								{src}
								alt="Solar installation {i + 6}"
								sizes="(min-width: 1024px) 320px, 50vw"
								class="ds-zoom h-full w-full object-cover"
							/>
						</div>
					{/each}
				</div>
			{/if}

			<div class="mt-16 border-t border-black/10 pt-10">
				<p class="text-center text-xs font-semibold tracking-[0.14em] text-zinc-500 uppercase">
					Tier 1 brands we install
				</p>
				<div class="mt-8 grid grid-cols-3 items-center gap-x-8 gap-y-6 sm:grid-cols-6">
					{#each brands as b (b.alt)}
						<enhanced:img
							src={b.src}
							alt={b.alt}
							sizes="160px"
							class="mx-auto max-h-12 w-auto object-contain opacity-70 mix-blend-multiply grayscale transition hover:opacity-100 hover:grayscale-0"
						/>
					{/each}
				</div>
				<div class="mt-12 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
					{#each accreditations as a (a.alt)}
						<enhanced:img
							src={a.src}
							alt={a.alt}
							sizes="160px"
							class="h-20 w-auto mix-blend-multiply sm:h-24"
						/>
					{/each}
				</div>
			</div>
		</div>
	</section>
</div>
