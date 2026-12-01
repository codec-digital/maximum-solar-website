<script lang="ts">
	import { Mail, Phone } from '@lucide/svelte';
	import { reveal, REVEAL } from '$lib/design-system/reveal';
	import EnquiryForm from './EnquiryForm.svelte';

	/** Closing enquiry block: heading + direct contact on the left, form card on the right. */
	let {
		eyebrow = 'Free quote',
		titleLead,
		titleGold,
		intro,
		formType,
		successMessage,
		successTitle,
		submitLabel,
		againLabel,
		messagePlaceholder,
		id = 'contact-form'
	}: {
		eyebrow?: string;
		titleLead: string;
		titleGold?: string;
		intro: string;
		formType: string;
		successMessage?: string;
		successTitle?: string;
		submitLabel?: string;
		againLabel?: string;
		messagePlaceholder?: string;
		id?: string;
	} = $props();
</script>

<section {id} class="scroll-mt-24 px-2 pb-16 sm:px-3 sm:pb-24">
	<div
		class="relative mx-auto max-w-7xl overflow-hidden rounded-panel bg-ink-900 px-6 py-16 sm:px-10 sm:py-20 lg:px-16"
	>
		<div class="ds-dots pointer-events-none absolute inset-0 opacity-50"></div>
		<div class="relative grid gap-12 lg:grid-cols-12 lg:gap-16">
			<div class="lg:col-span-5" use:reveal>
				<p class="ds-eyebrow">{eyebrow}</p>
				<h2 class="ds-h2 mt-5 text-white">
					{titleLead}
					{#if titleGold}<span class="ds-text-gold">{titleGold}</span>{/if}
				</h2>
				<p class="ds-lead mt-6 text-zinc-300">{intro}</p>
				<div class="mt-10 grid gap-3">
					<a
						href="tel:1300457542"
						class="group flex items-center gap-4 rounded-card bg-white/5 p-4 transition hover:bg-white/8"
					>
						<span class="ds-chip ds-chip-gold"><Phone class="size-5" /></span>
						<span>
							<span class="block text-sm text-zinc-400">Call us</span>
							<span class="block font-semibold text-white">1300 457 542</span>
						</span>
					</a>
					<a
						href="mailto:info@maximumsolar.com.au"
						class="group flex items-center gap-4 rounded-card bg-white/5 p-4 transition hover:bg-white/8"
					>
						<span class="ds-chip ds-chip-gold"><Mail class="size-5" /></span>
						<span>
							<span class="block text-sm text-zinc-400">Email us</span>
							<span class="block font-semibold text-white">info@maximumsolar.com.au</span>
						</span>
					</a>
				</div>
			</div>
			<!-- Form sits directly on the panel (no nested card) -->
			<div class="lg:col-span-7 lg:pt-2" use:reveal={REVEAL.lede}>
				<!-- Undefined props fall back to the form's defaults -->
				<EnquiryForm
					{formType}
					{successMessage}
					{successTitle}
					{submitLabel}
					{againLabel}
					{messagePlaceholder}
				/>
			</div>
		</div>
	</div>
</section>
