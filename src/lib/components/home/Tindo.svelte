<script lang="ts">
	import * as Accordion from '$lib/components/ui/accordion';
	import { reveal, REVEAL } from '$lib/design-system/reveal';

	const items = [
		{
			question: 'Australian-Made Excellence',
			answer:
				'By choosing Tindo, we get to support local innovation and jobs while ensuring we can provide top-quality products designed specifically for our climate.'
		},
		{
			question: 'Superior Performance',
			answer:
				"Tindo's panels consistently outperform in independent tests, demonstrating excellent efficiency and durability in Australia's harsh conditions. Their latest Walara Series offers up to 20.4% efficiency, maximising energy production for our clients."
		},
		{
			question: 'Unmatched Warranty',
			answer:
				"Tindo's 25-year full manufacturer's replacement warranty gives us and our customers peace of mind, reflecting our confidence in their products' longevity and performance."
		},
		{
			question: 'Environmental Commitment',
			answer:
				'By using Tindo panels, we reduce the carbon footprint associated with long-distance shipping. Tindo also uses renewable energy in their manufacturing process, aligning with our own sustainability goals.'
		},
		{
			question: 'Cutting-Edge Technology',
			answer:
				'Tindo employs advanced manufacturing techniques, including advanced robotics and AI, ensuring consistent high quality. Their panels feature innovative designs like the M10 solar cells and half-cut cell technology.'
		},
		{
			question: 'Future-Focused Innovation',
			answer:
				"Tindo's commitment to growth and innovation, including plans for a $100 million Gigafactory, ensures we'll have access to cutting-edge solar technology for years to come."
		}
	];
</script>

<section class="px-2 sm:px-3">
	<div class="ds-light px-6 py-20 sm:py-28 lg:px-10">
		<div class="mx-auto grid max-w-7xl items-start gap-14 lg:grid-cols-2 lg:gap-20">
			<div>
				<div use:reveal>
					<p class="ds-eyebrow ds-eyebrow-dark">Our panels</p>
					<h2 class="ds-h2 mt-5 text-ink-950">Why we use Tindo Solar</h2>
				</div>
				<div class="max-w-xl text-lg leading-8 text-zinc-700" use:reveal={REVEAL.lede}>
					<p class="mt-6">
						By partnering with Tindo Solar, we offer our customers not just a solar panel, but a piece
						of Australian innovation that delivers exceptional performance, durability, and value.
					</p>
					<p class="mt-6">
						It's our way of supporting the local economy while providing the best solar solutions to
						our clients.
					</p>
				</div>

				<div class="mt-8 max-w-2xl" use:reveal={REVEAL.lede * 2}>
					<Accordion.Root type="single" class="w-full">
						{#each items as item (item.question)}
							<Accordion.Item class="border-b border-black/10">
								<Accordion.Trigger class="w-full py-5 text-left text-lg font-semibold text-ink-950"
									>{item.question}</Accordion.Trigger
								>
								<Accordion.Content class="w-full pr-12">
									<p class="pb-4 text-base leading-7 text-zinc-700">{item.answer}</p>
								</Accordion.Content>
							</Accordion.Item>
						{/each}
					</Accordion.Root>
				</div>
			</div>

			<div class="flex flex-col items-center gap-8 lg:sticky lg:top-28" use:reveal={REVEAL.lede}>
				<div class="flex items-center justify-center gap-10">
					<a
						href="https://tindosolar.com.au/"
						aria-label="tindo solar"
						target="_blank"
						rel="noopener noreferrer"
					>
						<enhanced:img
							src="/src/lib/assets/images/logos/tindo-partner.png"
							alt="tindo solar"
							class="h-20 w-auto mix-blend-multiply sm:h-24"
						/>
					</a>
					<enhanced:img
						src="/src/lib/assets/images/logos/aus-made.png"
						alt="aus made"
						class="h-20 w-auto mix-blend-multiply sm:h-24"
					/>
				</div>
				<div class="aspect-video w-full overflow-hidden rounded-card bg-black shadow-[0_30px_60px_-30px_rgb(0_0_0/0.45)]">
					<iframe
						width="100%"
						height="100%"
						src="https://www.youtube.com/embed/dmxM1Kff5Fc"
						title="YouTube video player"
						frameborder="0"
						allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
						allowfullscreen
						loading="lazy"
					></iframe>
				</div>
			</div>
		</div>
	</div>
</section>
