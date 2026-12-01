<script lang="ts">
	import { TrendingUp, Phone, ArrowRight } from '@lucide/svelte';
	import { fade } from 'svelte/transition';
	import type { CalculationResult } from '$lib/solar/calculator';

	interface Props {
		result: CalculationResult;
	}

	let { result }: Props = $props();
</script>

<div in:fade={{ duration: 300 }} class="py-8 text-center">
	<div
		class="mx-auto mb-6 flex size-16 items-center justify-center rounded-full bg-gold-gradient text-[#1f1400]"
	>
		<TrendingUp class="size-8 text-zinc-900" />
	</div>
	<h2 class="font-heading text-2xl font-bold text-white md:text-3xl">
		Solar might not be the right fit yet.
	</h2>
	<p class="mx-auto mt-4 max-w-md text-zinc-400">
		Based on your current electricity bill, a solar system may not pay for itself as quickly as
		we would like. Book a free chat and we can look at your situation in more detail.
	</p>

	<div class="mx-auto mt-8 flex max-w-sm flex-col gap-3">
		<a
			href="/contact"
			class="ds-btn ds-btn-gold ds-btn-lg flex items-center justify-center gap-2"
		>
			Book a free chat
			<ArrowRight class="size-5" />
		</a>
		<a
			href="tel:1300457542"
			class="ds-btn ds-btn-ghost ds-btn-lg flex items-center justify-center gap-2"
		>
			<Phone class="size-5" />
			Call 1300 457 542
		</a>
	</div>
</div>
