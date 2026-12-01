<script lang="ts">
	import Tp from '$lib/assets/TP.svelte';
	import { Star } from '@lucide/svelte';
	import { reveal, REVEAL } from '$lib/design-system/reveal';

	const testimonials = [
		{
			name: 'Matthew Adams',
			date: '13 January 2024',
			headline: 'Had a great experience dealing with this company',
			text: 'Had a great experience dealing with this company. Found them to be very professional and easy to deal with. Recommend these guys for anyone going down this path - Matt',
			rating: 5
		},
		{
			name: 'Karen Trousselot',
			date: '11 January 2024',
			headline: 'Professional Service',
			text: 'The Maximum Solar team were very professional to deal with, fast turn around times with solution proposal, quotation, scheduling the job and implementing the solar system. Very happy with the product and the business dealings.',
			rating: 5
		},
		{
			name: 'Denis Mayne',
			date: '10 January 2024',
			headline: 'Maximum Solar 5 stars',
			text: 'Maximum Solar (Company) I dealt with two fine honest young men in Antonio and Patrick. They gave me the correct information required to make a decision. I have replaced my old system with a 13.2KW system and battery system. This was completed in a full day by their installation crew lead by Oliver, everyone in the crew knew their skill. I would recommend Maximum Solar with a 5 star.',
			rating: 5
		},
		{
			name: 'Lyn',
			date: '29 December 2023',
			headline: 'Maximum Solar',
			text: 'We went through Maximum Solar after a friends recommendation. We upgraded our old system to a bigger one and we couldn’t be happier with the whole process.',
			rating: 5
		},
		{
			name: 'Hamish Brass',
			date: '19 December 2023',
			headline: 'Awesome service, exactly what I needed',
			text: 'Super friendly and helpful team. Knowledgeable and communicated every detail well. Highly recommend.',
			rating: 5
		},
		{
			name: 'Chitti Lardi',
			date: '8 December 2023',
			headline: 'Great team. Fantastic Service',
			text: 'Antonio and his team are so professional and easy to work with. Squeezed us in before Chrissie and now we don’t even have to use the electrical system for hot water with all the sunshine we’re having. Highly recommend!',
			rating: 5
		},
		{
			name: 'Andras',
			date: '8 December 2023',
			headline: 'Easy and smooth process',
			text: 'They have been very professional with a good knowledge. The process was very smooth, it was easy to communicate. I’d highly recommend.',
			rating: 5
		},
		{
			name: 'Monica Bianchi',
			date: '7 December 2023',
			headline: 'Above and beyond',
			text: 'Really happy with the whole process with these guys. The staff are friendly and genuine, and they went above and beyond to get me locked in before the New Year. Cheers guys, definitely going to recommend you to anyone I know that might be interested in Solar.',
			rating: 5
		}
	];

	// Two rows drifting in opposite directions; each row is doubled for a seamless loop.
	const rows = [
		{ items: testimonials.slice(0, 4), reverse: false, duration: 70 },
		{ items: testimonials.slice(4), reverse: true, duration: 80 }
	];
</script>

<section class="py-24 sm:py-32">
	<div class="mx-auto max-w-3xl px-6 text-center" use:reveal>
		<p class="ds-eyebrow">Reviews</p>
		<h2 class="ds-h2 mt-5 text-white">What our customers say</h2>
		<!-- Trustpilot wordmark is drawn in black; flip it to white on the dark page -->
		<div class="mt-6 [&_path[fill='black']]:fill-white">
			<Tp />
		</div>
	</div>

	<div class="mt-14 grid gap-4" use:reveal={REVEAL.lede}>
		{#each rows as row, r (r)}
			<div class="ds-marquee overflow-hidden">
				<div
					class="ds-marquee-track items-stretch {row.reverse ? 'ds-reverse' : ''}"
					style="--ds-marquee-duration: {row.duration}s"
				>
					{#each [...row.items, ...row.items] as t, i (i)}
						<figure
							class="ds-card mr-4 flex w-[19rem] shrink-0 flex-col p-6 sm:w-[24rem]"
							aria-hidden={i >= row.items.length ? 'true' : undefined}
						>
							<div class="flex gap-0.5" role="img" aria-label="{t.rating} out of 5 stars">
								{#each Array(5) as _, s (s)}
									<Star
										class="size-4 {s < t.rating
											? 'fill-gold-400 text-gold-400'
											: 'fill-zinc-700 text-zinc-700'}"
									/>
								{/each}
							</div>
							<p class="mt-4 font-semibold text-white">{t.headline}</p>
							<blockquote class="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">
								{t.text}
							</blockquote>
							<figcaption class="mt-5 flex items-center gap-3">
								<span class="ds-chip !h-9 !w-9 !rounded-full text-sm font-bold">{t.name[0]}</span>
								<span class="text-sm">
									<span class="block font-semibold text-white">{t.name}</span>
									<span class="text-zinc-500">{t.date}</span>
								</span>
							</figcaption>
						</figure>
					{/each}
				</div>
			</div>
		{/each}
	</div>
</section>
