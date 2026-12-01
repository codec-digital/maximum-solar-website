<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import PageHero from '$lib/components/site/PageHero.svelte';
	import FormFeedback from '$lib/components/site/FormFeedback.svelte';
	import { reveal, REVEAL } from '$lib/design-system/reveal';
	import { submitForm } from '$lib/forms/submit';
	import { browser } from '$app/environment';
	import { ArrowRight, Check, Loader2 } from '@lucide/svelte';

	import heroImage from '$lib/assets/images/careers.jpg?enhanced';

	const jobAreaOptions = ['Sales', 'Installation', 'Administration', 'Electrician'];

	const empty = () => ({
		name: '',
		email: '',
		phone: '',
		jobAreas: [] as string[],
		message: '',
		website: '' // honeypot: real visitors never fill this in
	});

	let form = $state(empty());
	let loading = $state(false);
	let submitted = $state(false);
	let errorMessage = $state('');

	function toggleArea(area: string) {
		form.jobAreas = form.jobAreas.includes(area)
			? form.jobAreas.filter((a) => a !== area)
			: [...form.jobAreas, area];
	}

	async function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		if (!browser) return;
		if (form.jobAreas.length === 0) {
			errorMessage = 'Please select at least one job area you are interested in.';
			return;
		}
		loading = true;
		errorMessage = '';
		try {
			await submitForm('/api/send-email', { ...form, type: 'Career Interest' });
			form = empty();
			submitted = true;
		} catch (err) {
			errorMessage = (err as Error).message;
		} finally {
			loading = false;
		}
	}

	function scrollToForm(e: MouseEvent) {
		e.preventDefault();
		document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' });
	}
</script>

<SEO
	title="Careers - Join Maximum Solar's Renewable Energy Team in Tasmania"
	description="Join Tasmania's leading solar company. We're hiring in sales, installation, administration, and electrical roles. Work with a fun, energetic team making a real difference in renewable energy."
	keywords="solar jobs Tasmania, renewable energy careers, solar installer jobs, electrical jobs Hobart, Maximum Solar careers, green energy jobs, solar technician jobs, clean energy employment"
	type="WebPage"
/>

<div class="ds overflow-x-clip">
	<PageHero
		eyebrow="Careers"
		image={heroImage}
		imageAlt="Solar installer at work on a rooftop"
		titleSize="h1"
	>
		{#snippet title()}Looking for a job in renewable energy? <span class="ds-text-gold"
				>We want to hear from you.</span
			>{/snippet}
		{#snippet actions()}
			<a href="#apply" onclick={scrollToForm} class="ds-btn ds-btn-gold ds-btn-lg"
				>Apply now <ArrowRight class="size-5" /></a
			>
		{/snippet}
	</PageHero>

	<section id="apply" class="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 sm:py-32 lg:px-10">
		<div class="grid gap-12 lg:grid-cols-12 lg:gap-16">
			<div class="lg:col-span-5">
				<div class="lg:sticky lg:top-28" use:reveal>
					<p class="ds-eyebrow">Join the team</p>
					<h2 class="ds-h2 mt-5 text-white">Let’s work together</h2>
					<p class="ds-lead mt-6 text-zinc-200">
						Our team is fun, energetic and driven to make a change.
					</p>
					<p class="mt-4 leading-8 text-zinc-400">
						Interested in working with us? Fill out some info and we will be in touch shortly! We
						encourage people from all backgrounds, ages and genders to apply.
					</p>
				</div>
			</div>

			<div class="ds-card p-6 sm:p-8 lg:col-span-7" use:reveal={REVEAL.lede}>
				{#if submitted}
					<FormFeedback
						success={{
							title: 'Your application has been received!',
							message:
								'Thank you for your interest in working with Maximum Solar. A member of our team will review your application and get back to you shortly.'
						}}
						againLabel="Submit Another Application"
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

						<fieldset>
							<legend class="ds-label">Which job areas are you interested in?</legend>
							<div class="flex flex-wrap gap-2">
								{#each jobAreaOptions as area (area)}
									{@const on = form.jobAreas.includes(area)}
									<label
										class="flex cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-gold-400 {on
											? 'bg-gold-gradient text-[#1f1400]'
											: 'bg-white/6 text-zinc-300 hover:bg-white/10 hover:text-white'}"
									>
										<input
											type="checkbox"
											class="sr-only"
											checked={on}
											onchange={() => toggleArea(area)}
										/>
										<span
											class="grid size-4 place-items-center rounded-full {on
												? 'bg-[#1f1400]/15'
												: 'bg-white/10'}"
										>
											{#if on}<Check class="size-3" />{/if}
										</span>
										{area}
									</label>
								{/each}
							</div>
						</fieldset>

						<div>
							<label for="message" class="ds-label flex justify-between"
								>Message <span class="font-normal text-zinc-500">Max 500 characters</span></label
							>
							<textarea
								id="message"
								rows="4"
								maxlength="500"
								required
								bind:value={form.message}
								placeholder="Please tell us about you and why you want to work with us"
								class="ds-input"
							></textarea>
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
									Submit application <ArrowRight class="size-5" />
								{/if}
							</button>
						</div>
					</form>
				{/if}
			</div>
		</div>
	</section>
</div>
