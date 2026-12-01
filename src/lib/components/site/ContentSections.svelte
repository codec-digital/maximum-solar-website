<script lang="ts">
	import { Check } from '@lucide/svelte';
	import { reveal, REVEAL, stagger } from '$lib/design-system/reveal';
	import type { ContentSection } from '$lib/data/locationPages';

	/**
	 * Renders CMS-style copy blocks (heading + paragraphs, or heading + bullets)
	 * in the design-system layouts. Text blocks are a heading/copy split and
	 * alternate between the page and raised backgrounds; bullet blocks become a
	 * grid of cards.
	 */
	let { sections }: { sections: ContentSection[] } = $props();

	// Alternate backgrounds across consecutive blocks for rhythm.
	const tones = $derived(sections.map((_, i) => (i % 2 === 1 ? 'bg-ink-900' : '')));
</script>

{#each sections as section, s (section.heading)}
	<section class="{tones[s]} py-20 sm:py-28">
		<div class="mx-auto max-w-7xl px-6 lg:px-10">
			{#if section.bullets}
				<h2 class="ds-h2 max-w-3xl text-white" use:reveal>{section.heading}</h2>
				{#if section.paragraphs}
					<div class="mt-6 max-w-3xl space-y-4 text-zinc-400" use:reveal={REVEAL.lede}>
						{#each section.paragraphs as p (p)}<p>{p}</p>{/each}
					</div>
				{/if}
				<ul class="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
					{#each section.bullets as bullet, i (bullet)}
						<li class="ds-card flex items-start gap-4 p-6" use:reveal={stagger(i)}>
							<span class="ds-chip ds-chip-gold !size-8 !rounded-full"><Check class="size-4" /></span>
							<span class="leading-7 text-zinc-200">{bullet}</span>
						</li>
					{/each}
				</ul>
			{:else}
				<div class="grid gap-8 lg:grid-cols-12 lg:gap-16">
					<h2 class="ds-h2 text-white lg:col-span-5" use:reveal>{section.heading}</h2>
					<div class="space-y-6 lg:col-span-7" use:reveal={REVEAL.lede}>
						{#each section.paragraphs ?? [] as p, i (p)}
							<p class={i === 0 ? 'ds-lead text-zinc-200' : 'leading-8 text-zinc-400'}>{p}</p>
						{/each}
					</div>
				</div>
			{/if}
		</div>
	</section>
{/each}
