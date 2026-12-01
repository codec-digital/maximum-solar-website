<script lang="ts">
	import { fly } from 'svelte/transition';
	import { AlertTriangle, CheckCircle2 } from '@lucide/svelte';

	/** Error banner (pass `error`) or success panel (pass `success`) shared by the site's forms. */
	let {
		error,
		success,
		againLabel = 'Submit Another Enquiry',
		onagain
	}: {
		error?: string;
		success?: { title: string; message: string };
		againLabel?: string;
		onagain?: () => void;
	} = $props();
</script>

{#if success}
	<div in:fly={{ y: 20, duration: 300 }} class="py-6 text-center" role="status">
		<span class="ds-chip ds-chip-gold mx-auto !size-14 !rounded-full"
			><CheckCircle2 class="size-7" /></span
		>
		<p class="ds-h3 mt-6 text-white">{success.title}</p>
		<p class="mx-auto mt-3 max-w-md text-zinc-400">{success.message}</p>
		{#if onagain}
			<button type="button" onclick={onagain} class="ds-btn ds-btn-ghost mt-8">{againLabel}</button>
		{/if}
	</div>
{:else if error}
	<div class="flex items-start gap-3 rounded-inner bg-red-500/10 p-4 text-sm text-red-200" role="alert">
		<AlertTriangle class="mt-0.5 size-4 shrink-0 text-red-400" />
		<div>
			<p class="font-semibold text-white">Submission Error</p>
			<p class="mt-1">{error}</p>
		</div>
	</div>
{/if}
