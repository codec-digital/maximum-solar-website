<script lang="ts">
	import Seo from '$lib/components/SEO.svelte';
	import PageHero from '$lib/components/site/PageHero.svelte';
	import FormFeedback from '$lib/components/site/FormFeedback.svelte';
	import OfficeDetails from '$lib/components/site/OfficeDetails.svelte';
	import { reveal } from '$lib/design-system/reveal';
	import { submitForm } from '$lib/forms/submit';
	import { browser } from '$app/environment';
	import { ArrowRight, Loader2 } from '@lucide/svelte';

	// Builder partnership enquiry: its own endpoint and fields.
	const empty = () => ({
		companyName: '',
		yourName: '',
		positionHeld: '',
		phone: '',
		email: '',
		website: '' // honeypot: real visitors never fill this in
	});

	let form = $state(empty());
	let loading = $state(false);
	let submitted = $state(false);
	let errorMessage = $state('');

	async function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		if (!browser) return;
		loading = true;
		errorMessage = '';
		try {
			await submitForm('/api/send-eoi', { ...form, type: 'Expression of Interest' });
			form = empty();
			submitted = true;
		} catch (err) {
			errorMessage = (err as Error).message;
		} finally {
			loading = false;
		}
	}
</script>

<Seo
	title="Expression of Interest - Maximum Solar Builder Partnership"
	description="Join Maximum Solar's network of trusted builders. Express your interest in partnering with Tasmania's leading solar installation company for residential and commercial projects."
	keywords="Maximum Solar partnership, builder collaboration Tasmania, solar installation partnership, commercial solar builders, residential solar contractors"
	type="WebPage"
/>

<div class="ds overflow-x-clip">
	<PageHero
		compact
		eyebrow="Builder partnerships"
		lead="Thank you for your interest in partnering with Maximum Solar. We work with trusted builders across Tasmania to deliver exceptional solar solutions for residential and commercial projects."
	>
		{#snippet title()}Expression of <span class="ds-text-gold">Interest</span>{/snippet}
		<p class="mt-6 text-zinc-400 italic">
			Fill out the form below to learn more about our products and services.
		</p>
	</PageHero>

	<section class="px-2 pb-3 sm:px-3 sm:pb-4">
		<div class="ds-card mx-auto max-w-7xl p-6 sm:p-10 lg:p-12" use:reveal>
			{#if submitted}
				<FormFeedback
					success={{
						title: 'Your expression of interest has been received!',
						message:
							'Thank you for your interest in partnering with Maximum Solar. A member of our team will get back to you shortly with more information about our services and partnership opportunities.'
					}}
					againLabel="Submit Another Request"
					onagain={() => (submitted = false)}
				/>
			{:else}
				<form onsubmit={handleSubmit} method="POST" class="grid gap-5">
					<div class="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
						<label for="website">Website</label>
						<input
							type="text"
							id="website"
							name="website"
							tabindex="-1"
							autocomplete="off"
							bind:value={form.website}
						/>
					</div>
					<FormFeedback error={errorMessage} />

					<div class="grid gap-5 sm:grid-cols-2">
						<div>
							<label for="company-name" class="ds-label">Company name</label>
							<input
								type="text"
								id="company-name"
								autocomplete="organization"
								required
								bind:value={form.companyName}
								class="ds-input"
							/>
						</div>
						<div>
							<label for="your-name" class="ds-label">Your name</label>
							<input
								type="text"
								id="your-name"
								autocomplete="name"
								required
								bind:value={form.yourName}
								class="ds-input"
							/>
						</div>
						<div>
							<label for="position-held" class="ds-label">Position held</label>
							<input
								type="text"
								id="position-held"
								autocomplete="organization-title"
								required
								bind:value={form.positionHeld}
								class="ds-input"
							/>
						</div>
						<div>
							<label for="phone-number" class="ds-label">Phone number</label>
							<input
								type="tel"
								id="phone-number"
								autocomplete="tel"
								required
								bind:value={form.phone}
								class="ds-input"
							/>
						</div>
						<div class="sm:col-span-2">
							<label for="email" class="ds-label">Email</label>
							<input
								type="email"
								id="email"
								autocomplete="email"
								required
								bind:value={form.email}
								class="ds-input"
							/>
						</div>
					</div>

					<div class="pt-2">
						<button
							type="submit"
							disabled={loading}
							class="ds-btn ds-btn-gold ds-btn-lg w-full sm:w-auto"
						>
							{#if loading}
								<Loader2 class="size-5 animate-spin" /> Submitting...
							{:else}
								Submit <ArrowRight class="size-5" />
							{/if}
						</button>
					</div>
				</form>
			{/if}
		</div>
	</section>

	<OfficeDetails />
</div>
