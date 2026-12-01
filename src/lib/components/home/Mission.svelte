<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import ContactDialog from './ContactDialog.svelte';
	import { reveal, REVEAL } from '$lib/design-system/reveal';
</script>

<section class="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-10">
	<div class="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
		<div class="relative" use:reveal>
			<div class="overflow-hidden rounded-card">
				<enhanced:img
					src="/src/lib/assets/images/mission.web.jpg"
					alt="Patrick Bass and Antonio Macri in front of the Maximum Solar vans"
					class="aspect-[4/5] w-full object-cover"
					loading="lazy"
				/>
			</div>
			<figure
				class="ds-glass absolute -right-2 -bottom-8 max-w-xs rounded-card p-5 sm:-right-8"
			>
				<blockquote class="text-sm leading-relaxed text-zinc-200">
					“We take pride in using only the best tier 1 products for our solar installations.”
				</blockquote>
				<figcaption class="mt-3 text-xs font-semibold tracking-wide text-gold-300 uppercase">
					Maximum Solar
				</figcaption>
			</figure>
		</div>
		<div use:reveal={REVEAL.lede}>
			<p class="ds-eyebrow">Our mission</p>
			<h2 class="ds-h2 mt-5 text-white">Run by long time Tassie locals</h2>
			<p class="ds-lead mt-6 text-zinc-300">
				Patrick Bass and Antonio Macri bring experience and knowledge into Tasmania’s energy industry.
			</p>
			<div class="mt-6 space-y-4 text-zinc-400">
				<p>
					With 13 years industry experience, the team at Maximum Solar are committed to providing long
					lasting, high quality service and products to the people of Tasmania.
				</p>
				<p>
					As a locally owned and operated Tasmanian company with offices in Hobart and Launceston, our
					mission is to provide exceptional solar energy solutions to the local community statewide
					and to the rest of Australia.
				</p>
			</div>
			<div class="mt-10 flex flex-col items-start gap-3 sm:flex-row">
				<ContactDialog variant="gold" size="md" label="Get a quote" />
				<a href="/the-process" class="ds-btn ds-btn-ghost">Our process <ArrowRight class="size-4" /></a>
			</div>
		</div>
	</div>
</section>
