<script lang="ts">
	import { Phone } from '@lucide/svelte';
	import ContactDialog from '$lib/components/home/ContactDialog.svelte';
	import { reveal } from '$lib/design-system/reveal';

	/** Closing call to action used at the foot of every redesigned page. */
	let {
		titleLead = 'Ready to',
		titleGold = 'make the switch?',
		lede = 'Get a free, no-obligation quote from a local Tasmanian team.',
		ctaLabel = 'Get a free quote',
		id = 'quote'
	}: {
		titleLead?: string;
		titleGold?: string;
		lede?: string;
		ctaLabel?: string;
		id?: string;
	} = $props();
</script>

<section {id} class="px-2 py-16 sm:px-3 sm:py-24">
	<div
		class="relative mx-auto max-w-7xl overflow-hidden rounded-panel bg-ink-850 px-6 py-20 text-center shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_0_0_1px_rgb(255_255_255/0.08)] sm:px-12 sm:py-28"
		use:reveal
	>
		<div class="ds-dots pointer-events-none absolute inset-0"></div>
		<div class="ds-glow -bottom-56 left-1/2 h-[30rem] w-[60rem] -translate-x-1/2 opacity-80"></div>
		<div class="relative">
			<enhanced:img src="/src/lib/assets/images/lion-mark.png" alt="" class="mx-auto h-16 w-auto" />
			<h2 class="ds-h1 mx-auto mt-8 max-w-3xl text-white">
				{titleLead} <span class="ds-text-gold">{titleGold}</span>
			</h2>
			<p class="ds-lead mx-auto mt-5 max-w-xl text-zinc-300">{lede}</p>
			<div class="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
				<ContactDialog variant="gold" label={ctaLabel} />
				<a href="tel:1300457542" class="ds-btn ds-btn-ghost ds-btn-lg"
					><Phone class="size-4" /> 1300 457 542</a
				>
			</div>
		</div>
	</div>
</section>
