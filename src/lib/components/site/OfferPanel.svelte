<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { Picture } from 'vite-imagetools';
	import { CheckCircle2 } from '@lucide/svelte';
	import { reveal } from '$lib/design-system/reveal';

	/** Pricing / offer split panel: photo on one side, price + inclusions on the other. */
	let {
		id,
		eyebrow,
		titleLead,
		titleGold,
		intro,
		price,
		per,
		items,
		image,
		imageAlt,
		note,
		cta
	}: {
		id?: string;
		eyebrow?: string;
		titleLead: string;
		titleGold?: string;
		intro: string;
		price: string;
		per: string;
		items: string[];
		image: Picture | string;
		imageAlt: string;
		note?: Snippet;
		cta?: Snippet;
	} = $props();
</script>

<section {id} class="scroll-mt-24 px-2 sm:px-3">
	<div class="mx-auto grid max-w-[90rem] overflow-hidden rounded-panel bg-ink-900 lg:grid-cols-2">
		<div class="relative min-h-72 lg:min-h-full">
			<enhanced:img
				src={image}
				alt={imageAlt}
				sizes="(min-width: 1024px) 50vw, 100vw"
				class="absolute inset-0 h-full w-full object-cover"
			/>
		</div>
		<div class="px-6 py-16 sm:px-12 sm:py-20 lg:px-16 lg:py-24" use:reveal>
			{#if eyebrow}<p class="ds-eyebrow">{eyebrow}</p>{/if}
			<h2 class="ds-h2 mt-5 text-white">
				{titleLead}
				{#if titleGold}<span class="ds-text-gold">{titleGold}</span>{/if}
			</h2>
			<p class="ds-lead mt-6 max-w-lg text-zinc-300">{intro}</p>
			<p class="mt-8 flex items-baseline gap-x-2">
				<span class="font-heading ds-text-gold text-6xl">{price}</span>
				<span class="text-zinc-400">{per}</span>
			</p>
			<ul class="mt-8 space-y-3">
				{#each items as item (item)}
					<li class="flex items-center gap-3 text-zinc-200">
						<CheckCircle2 class="size-5 shrink-0 text-gold-400" />{item}
					</li>
				{/each}
			</ul>
			{#if note}
				<div class="mt-8 max-w-lg rounded-inner bg-white/6 p-4 text-sm text-zinc-200">
					{@render note()}
				</div>
			{/if}
			{#if cta}<div class="mt-10">{@render cta()}</div>{/if}
		</div>
	</div>
</section>
