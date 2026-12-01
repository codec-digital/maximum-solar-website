<script lang="ts" module>
	import type { Component } from 'svelte';
	import { Award, MapPin, ShieldCheck, Wrench } from '@lucide/svelte';

	export type Stat = { icon: Component; value: string; unit: string; label: string };

	/** Brand trust points, shared by the homepage and inner pages. */
	export const TRUST_STATS: Stat[] = [
		{ icon: Award, value: '13+', unit: 'years', label: 'Local industry experience' },
		{ icon: MapPin, value: '100%', unit: 'Tasmanian', label: 'Locally owned and operated' },
		{ icon: ShieldCheck, value: 'CEC', unit: 'accredited', label: 'Fully qualified install team' },
		{ icon: Wrench, value: '10-yr', unit: 'warranty', label: 'On workmanship, every install' }
	];
</script>

<script lang="ts">
	import { reveal, stagger } from '$lib/design-system/reveal';

	/** Cards pulled up over the bottom of a hero (pair with `overlap` on the hero). */
	let { stats = TRUST_STATS }: { stats?: Stat[] } = $props();
</script>

<section class="relative z-10 mx-auto -mt-20 max-w-7xl px-6 lg:px-10">
	<div class="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
		{#each stats as s, i (s.label)}
			<div class="ds-card p-5 sm:p-6" use:reveal={stagger(i)}>
				<span class="ds-chip ds-chip-gold"><s.icon class="size-5" /></span>
				<p class="mt-6 flex flex-wrap items-baseline gap-x-2">
					<span class="font-heading ds-text-gold text-4xl whitespace-nowrap sm:text-5xl"
						>{s.value}</span
					>
					<span class="text-sm font-semibold text-white">{s.unit}</span>
				</p>
				<p class="mt-1 text-sm text-zinc-400">{s.label}</p>
			</div>
		{/each}
	</div>
</section>
