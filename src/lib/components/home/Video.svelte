<script lang="ts">
	import { Play } from '@lucide/svelte';
	import { reveal, REVEAL } from '$lib/design-system/reveal';

	let videoElement = $state<HTMLVideoElement>();
	let started = $state(false);

	function play() {
		started = true;
		videoElement?.play().catch(() => {});
	}
</script>

<section id="about" class="relative scroll-mt-20 bg-ink-900 py-24 sm:py-32">
	<div class="ds-dots pointer-events-none absolute inset-0 opacity-60"></div>
	<div class="relative mx-auto max-w-7xl px-6 lg:px-10">
		<div class="mx-auto max-w-3xl text-center" use:reveal>
			<p class="ds-eyebrow">Locally owned</p>
			<h2 class="ds-h2 mt-5 text-white">
				100% Tasmanian <span class="ds-text-gold">owned and operated.</span>
			</h2>
			<p class="ds-lead mx-auto mt-6 max-w-2xl text-zinc-400">
				A mission driven company providing exceptional solar energy solutions to the people of
				Tasmania and Australia, with peace of mind and high quality installs that cut both your bills and
				your carbon footprint.
			</p>
		</div>

		<div class="relative mx-auto mt-14 max-w-6xl" use:reveal={REVEAL.lede}>
			<div class="ds-glow -inset-x-10 -inset-y-16 opacity-50"></div>
			<div
				class="relative aspect-video overflow-hidden rounded-panel bg-black shadow-[0_40px_80px_-40px_rgb(0_0_0/0.9)]"
			>
				<video
					bind:this={videoElement}
					src="/videos/home/promo-video.mp4"
					poster="/videos/home/promo-poster.jpg"
					preload="none"
					playsinline
					controls={started}
					class="h-full w-full object-cover"
				>
					<track kind="captions" />
				</video>
				{#if !started}
					<button
						type="button"
						onclick={play}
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
