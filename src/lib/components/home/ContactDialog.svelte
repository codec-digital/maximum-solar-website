<script lang="ts">
	import { MediaQuery } from 'svelte/reactivity';
	import * as Dialog from '$lib/components/ui/dialog/index.js';
	import * as Drawer from '$lib/components/ui/drawer/index.js';
	import { Input } from '$lib/components/ui/input/index.js';
	import { Label } from '$lib/components/ui/label/index.js';
	import { Button, buttonVariants } from '$lib/components/ui/button/index.js';
	import * as Alert from '$lib/components/ui/alert';
	import { ArrowRight, Loader2, CheckCircle, AlertTriangle } from '@lucide/svelte';
	import { fly } from 'svelte/transition';
	import { browser } from '$app/environment';
	// import { EMAIL_ENDPOINT } from '$lib/config/environment';
	// import { logApiRequest, logApiResponse } from '$lib/utils/api-debug';

	// Temporary fallback values - replace with actual imports when available
	const EMAIL_ENDPOINT = '/api/send-email';
	const logApiRequest = (url: string, options: any) => console.log('API Request:', url, options);
	const logApiResponse = (url: string, response: any) =>
		console.log('API Response:', url, response);

	/** 'gold' = redesigned primary button (homepage); 'light' = the original white button. */
	export let variant: 'gold' | 'light' = 'light';
	/** Trigger text (defaults to the original wording). */
	export let label = 'Get Your Free Quote';
	/** Size of the gold trigger. */
	export let size: 'md' | 'lg' = 'lg';
	$: triggerClass =
		variant === 'gold'
			? `ds-btn ds-btn-gold ${size === 'lg' ? 'ds-btn-lg' : ''}`
			: 'all inline-block rounded-full bg-white px-8 py-4 text-base font-bold text-black transition hover:bg-white/80 sm:text-lg';

	let open = false;
	const isDesktop = new MediaQuery('(min-width: 768px)');

	// Contact form data
	let formData = {
		name: '',
		email: '',
		phone: '',
		postCode: '',
		preferredContact: 'Either',
		message: '',
		formType: 'General Contact Form',
		website: '' // honeypot — real visitors never fill this in
	};

	let loading = false;
	let submitted = false;
	let error = false;
	let errorMessage = '';

	function resetForm() {
		formData.name = '';
		formData.email = '';
		formData.phone = '';
		formData.postCode = '';
		formData.preferredContact = 'Either';
		formData.message = '';
		formData.formType = 'General Contact Form';
		loading = false;
		error = false;
		errorMessage = '';
	}

	function closeAndReset() {
		open = false;
		setTimeout(() => {
			submitted = false;
			resetForm();
		}, 300); // Reset after dialog closes
	}

	async function handleSubmit(e: SubmitEvent) {
		e.preventDefault();

		// Only proceed if we're running in the browser
		if (!browser) return;

		loading = true;
		error = false;
		errorMessage = '';

		const submissionData = {
			name: formData.name,
			email: formData.email,
			phone: formData.phone,
			postCode: formData.postCode,
			preferredContact: formData.preferredContact,
			message: formData.message,
			type: formData.formType,
			website: formData.website
		};

		try {
			const requestOptions: RequestInit = {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify(submissionData),
				credentials: 'same-origin'
			};

			logApiRequest(EMAIL_ENDPOINT, requestOptions);
			const response = await fetch(EMAIL_ENDPOINT, requestOptions);

			if (!response.ok) {
				const errorText = await response.text().catch(() => '');
				let message = 'Failed to send email';

				try {
					// Try to parse error as JSON
					const errorJson = JSON.parse(errorText);
					if (errorJson && errorJson.error) {
						message = errorJson.error;
					}
				} catch (e) {
					// If not JSON, use status text
					message = `Server error: ${response.status} ${response.statusText}`;
				}

				throw new Error(message);
			}

			const result = await response.json();

			if (result.success) {
				resetForm();
				submitted = true;
			} else {
				throw new Error(result.error || 'Failed to send email');
			}
		} catch (err) {
			console.error('Error sending email:', err);
			logApiResponse(EMAIL_ENDPOINT, err);

			// Detect CORS errors which typically show up as TypeError or opaque responses
			if (err instanceof Error && err.name === 'TypeError' && err.message.includes('fetch')) {
				errorMessage =
					'Network error: Failed to connect to our server. This might be due to a CORS restriction or network issue.';
			} else {
				errorMessage =
					err instanceof Error ? err.message : 'Failed to send email. Please try again.';
			}

			error = true;
		} finally {
			loading = false;
		}
	}
</script>

{#if isDesktop.current}
	<Dialog.Root bind:open>
		<Dialog.Trigger>
			<span class={triggerClass}>
				{label} <ArrowRight class="{variant === 'gold' ? 'size-5' : 'ml-2 inline h-5 w-5'}" />
			</span>
		</Dialog.Trigger>
		<Dialog.Content class="dark bg-ink-900 sm:max-w-[550px]">
			<Dialog.Header>
				<h2 class="font-heading text-3xl font-semibold tracking-tight text-white">
					Switch to solar at no upfront cost
				</h2>
				<Dialog.Description class="mt-2 text-lg/8 text-zinc-300">
					Find out how much you could save with a solar-powered solution.
				</Dialog.Description>
			</Dialog.Header>

			{#if !submitted}
				<form on:submit={handleSubmit} method="POST" class="mt-6 grid items-start gap-4">
					<div class="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
						<label for="website">Website</label>
						<input
							type="text"
							id="website"
							name="website"
							tabindex="-1"
							autocomplete="off"
							bind:value={formData.website}
						/>
					</div>
					{#if error}
						<Alert.Root class="mb-4 bg-red-50/10 text-white">
							<AlertTriangle class="h-4 w-4 text-red-400" />
							<Alert.Title class="text-white">Submission Error</Alert.Title>
							<Alert.Description class="text-zinc-300">
								{errorMessage}
							</Alert.Description>
						</Alert.Root>
					{/if}
					<div class="grid gap-2">
						<Label for="full-name" class="text-sm/6 font-semibold text-white">Full name</Label>
						<div class="mt-2.5">
							<input
								type="text"
								id="full-name"
								name="full-name"
								autocomplete="name"
								bind:value={formData.name}
								required
								class="block w-full rounded-full bg-zinc-800 px-6 py-2 text-base text-white placeholder:text-zinc-500 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-gold-400"
							/>
						</div>
					</div>
					<div class="grid gap-2">
						<Label for="email" class="text-sm/6 font-semibold text-white">Email</Label>
						<div class="mt-2.5">
							<input
								type="email"
								id="email"
								name="email"
								autocomplete="email"
								bind:value={formData.email}
								required
								class="block w-full rounded-full bg-zinc-800 px-6 py-2 text-base text-white placeholder:text-zinc-500 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-gold-400"
							/>
						</div>
					</div>
					<div class="grid gap-2">
						<div class="flex justify-between text-sm/6">
							<Label for="phone-number" class="font-semibold text-white">Phone number</Label>
							<p class="text-zinc-400">Required</p>
						</div>
						<div class="mt-2.5">
							<input
								type="tel"
								id="phone-number"
								name="phone-number"
								autocomplete="tel"
								bind:value={formData.phone}
								required
								class="block w-full rounded-full bg-zinc-800 px-6 py-2 text-base text-white placeholder:text-zinc-500 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-gold-400"
							/>
						</div>
					</div>
					<div class="grid gap-2">
						<Label for="postcode" class="text-sm/6 font-semibold text-white">Suburb and State</Label
						>
						<div class="mt-2.5">
							<input
								type="text"
								id="postcode"
								name="postcode"
								autocomplete="postal-code"
								bind:value={formData.postCode}
								class="block w-full rounded-full bg-zinc-800 px-6 py-2 text-base text-white placeholder:text-zinc-500 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-gold-400"
							/>
						</div>
					</div>
					<div class="grid gap-2">
						<Label for="preferred-contact" class="text-sm/6 font-semibold text-white"
							>Preferred contact method</Label
						>
						<div class="mt-2.5">
							<select
								id="preferred-contact"
								name="preferred-contact"
								bind:value={formData.preferredContact}
								class="block w-full rounded-full bg-zinc-800 px-6 py-2 text-base text-white placeholder:text-zinc-500 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-gold-400"
							>
								<option value="Either">Either</option>
								<option value="Phone">Phone</option>
								<option value="Email">Email</option>
							</select>
						</div>
					</div>
					<div class="grid gap-2">
						<div class="flex justify-between text-sm/6">
							<Label for="message" class="font-semibold text-white">Message</Label>
							<p class="text-zinc-400">Max 500 characters</p>
						</div>
						<div class="mt-2.5">
							<textarea
								id="message"
								name="message"
								rows="4"
								bind:value={formData.message}
								placeholder="Tell us about your property and any specific requirements"
								class="block w-full rounded-card bg-zinc-800 px-6 py-2 text-base text-white placeholder:text-zinc-500 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-gold-400"
							></textarea>
						</div>
					</div>
					<div class="mt-6 flex justify-center">
						{#if !loading}
							<button
								type="submit"
								class="rounded-full bg-white px-8 py-3 text-center text-sm font-semibold text-black shadow-sm hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
							>
								Get Your Free Solar Quote
								<ArrowRight class="ml-2 inline h-4 w-4" />
							</button>
						{:else}
							<button
								type="button"
								disabled
								class="rounded-full bg-white px-8 py-3 text-center text-sm font-semibold text-black shadow-sm"
							>
								<Loader2 class="mr-2 inline h-4 w-4 animate-spin" />
								Submitting...
							</button>
						{/if}
					</div>
				</form>
			{:else}
				<div in:fly={{ y: 20, duration: 300 }}>
					<Alert.Root class="border-gold-400 bg-green-50/10 text-white">
						<CheckCircle class="h-4 w-4 fill-gold-400 text-gold-400" />
						<Alert.Title class="text-white">Your request has been received!</Alert.Title>
						<Alert.Description class="text-zinc-300">
							Thank you for your interest. A member of our team will get back to you shortly with a
							free solar quote.
						</Alert.Description>
					</Alert.Root>
					<div class="mt-6 flex justify-center">
						<button
							on:click={closeAndReset}
							class="rounded-full bg-white px-8 py-3 text-center text-sm font-semibold text-black shadow-sm hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
						>
							Close
						</button>
					</div>
				</div>
			{/if}

			{#if !submitted}
				<Dialog.Footer class="mt-4">
					<Dialog.Close
						class="dark border-white/10 text-zinc-400 transition hover:border-white/30 hover:bg-black/50 hover:text-white"
					>
						Cancel
					</Dialog.Close>
				</Dialog.Footer>
			{/if}
		</Dialog.Content>
	</Dialog.Root>
{:else}
	<Drawer.Root bind:open>
		<Drawer.Trigger>
			<span class={triggerClass}>
				{label} <ArrowRight class="{variant === 'gold' ? 'size-5' : 'ml-2 inline h-5 w-5'}" />
			</span>
		</Drawer.Trigger>
		<Drawer.Content class="dark flex h-[85dvh] flex-col bg-ink-900">
			<div class="h-full overflow-y-auto overscroll-contain pb-[env(safe-area-inset-bottom)]">
				<Drawer.Header class="text-center">
					<h2 class="font-heading text-3xl font-semibold tracking-tight text-white">
						Switch to solar at no upfront cost
					</h2>
					<Drawer.Description class="mt-2 text-lg/8 text-zinc-300">
						Find out how much you could save with a solar-powered solution.
					</Drawer.Description>
				</Drawer.Header>

				{#if !submitted}
					<form on:submit={handleSubmit} method="POST" class="grid items-start gap-4 px-4">
						<div class="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
							<label for="mobile-website">Website</label>
							<input
								type="text"
								id="mobile-website"
								name="website"
								tabindex="-1"
								autocomplete="off"
								bind:value={formData.website}
							/>
						</div>
						{#if error}
							<Alert.Root class="mb-4 bg-red-50/10 text-white">
								<AlertTriangle class="h-4 w-4 text-red-400" />
								<Alert.Title class="text-white">Submission Error</Alert.Title>
								<Alert.Description class="text-zinc-300">
									{errorMessage}
								</Alert.Description>
							</Alert.Root>
						{/if}
						<div class="grid gap-2">
							<Label for="mobile-full-name" class="text-sm/6 font-semibold text-white"
								>Full name</Label
							>
							<div class="mt-2.5">
								<input
									type="text"
									id="mobile-full-name"
									name="full-name"
									autocomplete="name"
									bind:value={formData.name}
									required
									class="block w-full rounded-full bg-zinc-800 px-6 py-2 text-base text-white placeholder:text-zinc-500 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-gold-400"
								/>
							</div>
						</div>
						<div class="grid gap-2">
							<Label for="mobile-email" class="text-sm/6 font-semibold text-white">Email</Label>
							<div class="mt-2.5">
								<input
									type="email"
									id="mobile-email"
									name="email"
									autocomplete="email"
									bind:value={formData.email}
									required
									class="block w-full rounded-full bg-zinc-800 px-6 py-2 text-base text-white placeholder:text-zinc-500 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-gold-400"
								/>
							</div>
						</div>
						<div class="grid gap-2">
							<div class="flex justify-between text-sm/6">
								<Label for="mobile-phone-number" class="font-semibold text-white"
									>Phone number</Label
								>
								<p class="text-zinc-400">Required</p>
							</div>
							<div class="mt-2.5">
								<input
									type="tel"
									id="mobile-phone-number"
									name="phone-number"
									autocomplete="tel"
									bind:value={formData.phone}
									required
									class="block w-full rounded-full bg-zinc-800 px-6 py-2 text-base text-white placeholder:text-zinc-500 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-gold-400"
								/>
							</div>
						</div>
						<div class="grid gap-2">
							<Label for="mobile-postcode" class="text-sm/6 font-semibold text-white"
								>Suburb and State</Label
							>
							<div class="mt-2.5">
								<input
									type="text"
									id="mobile-postcode"
									name="postcode"
									autocomplete="postal-code"
									bind:value={formData.postCode}
									class="block w-full rounded-full bg-zinc-800 px-6 py-2 text-base text-white placeholder:text-zinc-500 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-gold-400"
								/>
							</div>
						</div>
						<div class="grid gap-2">
							<Label for="mobile-preferred-contact" class="text-sm/6 font-semibold text-white"
								>Preferred contact method</Label
							>
							<div class="mt-2.5">
								<select
									id="mobile-preferred-contact"
									name="preferred-contact"
									bind:value={formData.preferredContact}
									class="block w-full rounded-full bg-zinc-800 px-6 py-2 text-base text-white placeholder:text-zinc-500 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-gold-400"
								>
									<option value="Either">Either</option>
									<option value="Phone">Phone</option>
									<option value="Email">Email</option>
								</select>
							</div>
						</div>
						<div class="grid gap-2">
							<div class="flex justify-between text-sm/6">
								<Label for="mobile-message" class="font-semibold text-white">Message</Label>
								<p class="text-zinc-400">Max 500 characters</p>
							</div>
							<div class="mt-2.5">
								<textarea
									id="mobile-message"
									name="message"
									rows="4"
									bind:value={formData.message}
									placeholder="Tell us about your property and any specific requirements"
									class="block w-full rounded-card bg-zinc-800 px-6 py-2 text-base text-white placeholder:text-zinc-500 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-gold-400"
								></textarea>
							</div>
						</div>
						<div class="mt-6 flex justify-center">
							{#if !loading}
								<button
									type="submit"
									class="rounded-full bg-white px-8 py-3 text-center text-sm font-semibold text-black shadow-sm hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
								>
									Get Your Free Solar Quote
									<ArrowRight class="ml-2 inline h-4 w-4" />
								</button>
							{:else}
								<button
									type="button"
									disabled
									class="rounded-full bg-white px-8 py-3 text-center text-sm font-semibold text-black shadow-sm"
								>
									<Loader2 class="mr-2 inline h-4 w-4 animate-spin" />
									Submitting...
								</button>
							{/if}
						</div>
					</form>
				{:else}
					<div class="px-4" in:fly={{ y: 20, duration: 300 }}>
						<Alert.Root class="border-gold-400 bg-green-50/10 text-white">
							<CheckCircle class="h-4 w-4 fill-gold-400 text-gold-400" />
							<Alert.Title class="text-white">Your request has been received!</Alert.Title>
							<Alert.Description class="text-zinc-300">
								Thank you for your interest. A member of our team will get back to you shortly with
								a free solar quote.
							</Alert.Description>
						</Alert.Root>
						<div class="mt-6 flex justify-center">
							<button
								on:click={closeAndReset}
								class="rounded-full bg-white px-8 py-3 text-center text-sm font-semibold text-black shadow-sm hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
							>
								Close
							</button>
						</div>
					</div>
				{/if}

				{#if !submitted}
					<Drawer.Footer class="flex justify-center pt-4">
						<Drawer.Close
							class="rounded-full border border-white/10 px-5 py-2 text-zinc-400 transition hover:border-white/30 hover:bg-black/50 hover:text-white"
						>
							Cancel
						</Drawer.Close>
					</Drawer.Footer>
				{/if}
			</div>
		</Drawer.Content>
	</Drawer.Root>
{/if}
