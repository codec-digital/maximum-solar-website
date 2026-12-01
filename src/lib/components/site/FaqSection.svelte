<script lang="ts">
	import { Plus } from '@lucide/svelte';
	import { reveal, REVEAL, stagger } from '$lib/design-system/reveal';

	/** FAQ block using the design-system accordion (separate borderless rows). */
	let {
		items,
		title = 'Frequently asked questions',
		subtitle,
		eyebrow = 'FAQ',
		id = 'faq'
	}: {
		items: { question: string; answer: string }[];
		title?: string;
		subtitle?: string;
		eyebrow?: string;
		id?: string;
	} = $props();
</script>

<section {id} class="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 sm:py-32 lg:px-10">
	<div class="grid gap-12 lg:grid-cols-12 lg:gap-16">
		<div class="lg:col-span-4">
			<div class="lg:sticky lg:top-28" use:reveal>
				<p class="ds-eyebrow">{eyebrow}</p>
				<h2 class="ds-h2 mt-5 text-white">{title}</h2>
				{#if subtitle}
					<p class="mt-5 text-zinc-400" use:reveal={REVEAL.lede}>{subtitle}</p>
				{/if}
			</div>
		</div>
		<div class="ds-accordion lg:col-span-8">
			{#each items as item, i (item.question)}
				<details open={i === 0} use:reveal={stagger(i)}>
					<summary class="text-white">
						{item.question}
						<span class="ds-acc-icon"><Plus class="size-4" /></span>
					</summary>
					<p class="px-6 pb-6 leading-7 text-zinc-400">{item.answer}</p>
				</details>
			{/each}
		</div>
	</div>
</section>
