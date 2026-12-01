<script lang="ts">
	import { fade } from 'svelte/transition';
	import Input from '$lib/components/ui/input/input.svelte';
	import Button from '$lib/components/ui/button/button.svelte';
	import Label from '$lib/components/ui/label/label.svelte';
	import { ArrowRight, CheckCircle, Loader2 } from '@lucide/svelte';

	let email = $state('');
	let loading = $state(false);
	let success = $state(false);
	let error = $state('');


	function resetForm() {
		if (success) {
			success = false;
			email = '';
			error = '';
		}
	}

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		loading = true;
		error = '';

		try {
			const response = await fetch('https://formspree.io/f/mwpkengg', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({ email })
			});

			if (response.ok) {
				success = true;
				email = '';
			} else {
				throw new Error('Submission failed');
			}
		} catch (err) {
			error = 'An error occurred. Please try again.';
		} finally {
			loading = false;
		}
	}
</script>

<form class="w-full max-w-md" onsubmit={handleSubmit}>
	<div class="relative flex w-full items-center justify-center">
		<div class="flex-grow">
			<Input
				placeholder="Enter your email"
				type="email"
				id="email"
				name="email"
				bind:value={email}
				required
				class="h-14 w-full rounded-full border-none bg-ink-800 pr-16 pl-5 text-white placeholder:text-white/50"
				on:focus={resetForm}
			/>
		</div>

		<Button
			type="submit"
			size="icon"
			class="{success
				? 'bg-gold-gradient hover:shadow-glow-gold'
				: 'bg-gold-gradient hover:shadow-glow-gold'} absolute right-2 flex items-center justify-center rounded-full font-bold text-[#1f1400]"
			disabled={loading || success}
		>
			{#if loading}
				<Loader2 class="h-5 w-5 animate-spin" />
			{:else if success}
				<CheckCircle class="h-5 w-5" />
			{:else}
				<ArrowRight class="h-5 w-5 text-black" />
			{/if}
		</Button>
	</div>

	{#if error}
		<p transition:fade class="mt-4 text-center text-red-600">{error}</p>
	{/if}
</form>
