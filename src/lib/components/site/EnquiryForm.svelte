<script lang="ts">
	import { browser } from '$app/environment';
	import { ArrowRight, Loader2 } from '@lucide/svelte';
	import { submitForm } from '$lib/forms/submit';
	import FormFeedback from './FormFeedback.svelte';

	/**
	 * Shared enquiry form (posts to /api/send-email). `formType` tags the email.
	 * Used by the service/location templates, maintenance pages and contact page.
	 */
	let {
		formType,
		successMessage = 'Thank you for getting in touch. A member of our team will contact you shortly.',
		messagePlaceholder = "Tell us about your property and what you'd like from your solar system",
		submitLabel = 'Get a free quote',
		successTitle = 'Your enquiry has been received!',
		againLabel = 'Submit Another Enquiry'
	}: {
		formType: string;
		successMessage?: string;
		messagePlaceholder?: string;
		submitLabel?: string;
		successTitle?: string;
		againLabel?: string;
	} = $props();

	const empty = () => ({
		name: '',
		email: '',
		phone: '',
		postCode: '',
		preferredContact: 'Either',
		message: '',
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
			await submitForm('/api/send-email', { ...form, type: formType });
			form = empty();
			submitted = true;
		} catch (err) {
			errorMessage = (err as Error).message;
		} finally {
			loading = false;
		}
	}
</script>

{#if submitted}
	<FormFeedback
		success={{ title: successTitle, message: successMessage }}
		{againLabel}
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
				<label for="full-name" class="ds-label">Full name</label>
				<input
					type="text"
					id="full-name"
					autocomplete="name"
					required
					bind:value={form.name}
					class="ds-input"
				/>
			</div>
			<div>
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
			<div>
				<label for="phone-number" class="ds-label flex justify-between"
					>Phone number <span class="font-normal text-zinc-500">Required</span></label
				>
				<input
					type="tel"
					id="phone-number"
					autocomplete="tel"
					required
					bind:value={form.phone}
					class="ds-input"
				/>
			</div>
			<div>
				<label for="postcode" class="ds-label">Suburb and State</label>
				<input
					type="text"
					id="postcode"
					autocomplete="postal-code"
					bind:value={form.postCode}
					class="ds-input"
				/>
			</div>
			<div>
				<label for="preferred-contact" class="ds-label">Preferred contact method</label>
				<select id="preferred-contact" bind:value={form.preferredContact} class="ds-input">
					<option value="Either">Either</option>
					<option value="Phone">Phone</option>
					<option value="Email">Email</option>
				</select>
			</div>
		</div>

		<div>
			<label for="message" class="ds-label flex justify-between"
				>Message <span class="font-normal text-zinc-500">Max 500 characters</span></label
			>
			<textarea
				id="message"
				rows="4"
				maxlength="500"
				bind:value={form.message}
				placeholder={messagePlaceholder}
				class="ds-input"
			></textarea>
		</div>

		<div class="pt-2">
			<button type="submit" disabled={loading} class="ds-btn ds-btn-gold ds-btn-lg w-full sm:w-auto">
				{#if loading}
					<Loader2 class="size-5 animate-spin" /> Submitting...
				{:else}
					{submitLabel} <ArrowRight class="size-5" />
				{/if}
			</button>
		</div>
	</form>
{/if}
