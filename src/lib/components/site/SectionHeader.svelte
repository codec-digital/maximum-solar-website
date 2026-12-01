<script lang="ts">
	import type { Snippet } from 'svelte';
	import { reveal, REVEAL } from '$lib/design-system/reveal';

	/**
	 * Section opener: eyebrow + heading, with optional supporting copy.
	 * `split` puts the copy to the right (homepage "What we do" pattern);
	 * `center` stacks everything centred.
	 */
	let {
		eyebrow,
		title,
		aside,
		layout = 'split',
		tone = 'dark',
		class: className = ''
	}: {
		eyebrow?: string;
		title: Snippet;
		aside?: Snippet;
		layout?: 'split' | 'center';
		tone?: 'dark' | 'light';
		class?: string;
	} = $props();

	const light = $derived(tone === 'light');
</script>

{#if layout === 'center'}
	<div class="mx-auto max-w-3xl text-center {className}" use:reveal>
		{#if eyebrow}<p class="ds-eyebrow {light ? 'ds-eyebrow-dark' : ''}">{eyebrow}</p>{/if}
		<h2 class="ds-h2 mt-5 {light ? 'text-ink-950' : 'text-white'}">{@render title()}</h2>
		{#if aside}
			<div class="ds-lead mx-auto mt-6 max-w-2xl {light ? 'text-zinc-600' : 'text-zinc-400'}">
				{@render aside()}
			</div>
		{/if}
	</div>
{:else}
	<div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-end {className}">
		<div class="max-w-2xl" use:reveal>
			{#if eyebrow}<p class="ds-eyebrow {light ? 'ds-eyebrow-dark' : ''}">{eyebrow}</p>{/if}
			<h2 class="ds-h2 mt-5 {light ? 'text-ink-950' : 'text-white'}">{@render title()}</h2>
		</div>
		{#if aside}
			<div class="max-w-md {light ? 'text-zinc-600' : 'text-zinc-400'}" use:reveal={REVEAL.lede}>
				{@render aside()}
			</div>
		{/if}
	</div>
{/if}
