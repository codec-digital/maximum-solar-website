<script lang="ts">
	import Seo from '$lib/components/SEO.svelte';
	import PageHero from '$lib/components/site/PageHero.svelte';
	import StatCards from '$lib/components/site/StatCards.svelte';
	import SectionHeader from '$lib/components/site/SectionHeader.svelte';
	import QuoteBand from '$lib/components/site/QuoteBand.svelte';
	import * as Carousel from '$lib/components/ui/carousel';
	import { reveal, REVEAL, stagger } from '$lib/design-system/reveal';
	import { ArrowRight, Check, Phone, X } from '@lucide/svelte';

	import solar from '$lib/assets/images/residential-solar-1.jpg?enhanced';
	import batteries from '$lib/assets/images/residential-solar-2.jpg?enhanced';
	import blackout from '$lib/assets/images/residential-solar-3.jpg?enhanced';

	import i1 from '$lib/assets/images/installations/installation1.jpeg?enhanced';
	import i2 from '$lib/assets/images/installations/installation2.jpeg?enhanced';
	import i3 from '$lib/assets/images/installations/installation3.jpeg?enhanced';
	import i4 from '$lib/assets/images/installations/installation4.jpeg?enhanced';
	import i5 from '$lib/assets/images/installations/installation5.jpeg?enhanced';
	import i6 from '$lib/assets/images/installations/installation6.jpeg?enhanced';
	import i7 from '$lib/assets/images/installations/installation7.jpeg?enhanced';
	import i8 from '$lib/assets/images/installations/installation8.jpeg?enhanced';
	import i9 from '$lib/assets/images/installations/installation9.jpeg?enhanced';

	const services = [
		{
			title: 'Solar',
			body: 'We service all types of properties across Tasmania and Australia. Expect a reduction on your bills straight away post-install.',
			image: solar,
			alt: 'Solar Panel Installation'
		},
		{
			title: 'Batteries',
			body: "Battery solutions for those with EV's, night time users or people just wanting to invest more to save more.",
			image: batteries,
			alt: 'Battery Storage Solutions'
		},
		{
			title: 'Black out protection',
			body: 'Talk to us today about how you can protect yourself from being cut off from power in the event of a black out. Great for fire-prone areas or life-saving devices.',
			image: blackout,
			alt: 'Solar-powered home with battery backup'
		}
	];

	const gallery = [i1, i2, i3, i4, i5, i6, i7, i8, i9];

	const evBenefits = [
		'Much cheaper than public charging stations or grid consumption',
		'Great for families who travel long distance - a fraction of petrol costs',
		'At home service and owned by you'
	];
	const viarisInfo = [
		"ORBIS has been around since the 1920's",
		'Function to allow charging your EV solely with solar',
		'Full monitoring capabilities',
		'European owned, designed and manufactured',
		'Super-fast and cost effective charging',
		'Can easily get spare parts or customer service in Australia',
		'Warranties 3 years',
		'Installed by licensed electricians only'
	];
	const comparison = {
		viaris: [
			'The chargers work with any EV',
			"Fully European and owned by ORBIS who have been around since the 1920's - high quality, high efficiency",
			'3-9 hours for 40%-100% charge'
		],
		market: [
			'Often only works with their brands',
			'Most EV chargers are new brands or imported from China as cheap options - lacking quality, customer service and longevity',
			'Charge time: Public stations or slow chargers can take 40-50 hrs'
		]
	};
</script>

<Seo
	title="Residential Solar Panels - Home Solar Installation Tasmania"
	description="Professional residential solar panel installation across Tasmania. From rural homes to city dwellings, tin to tile roofs - we've got you covered. Reduce bills, go fully electric, or get off-grid with Maximum Solar."
	keywords="residential solar panels Tasmania, home solar installation, solar panels for homes, residential solar systems Hobart, house solar panels, home renewable energy, solar for rural homes"
	type="WebPage"
/>

<div class="ds overflow-x-clip">
	<PageHero
		eyebrow="Residential solar · Tasmania"
		video={{ src: '/videos/residential/hero.mp4', poster: '/videos/residential/hero-poster.jpg' }}
		lead="From rural countryside homes to city dwellings, tin to tile, we’ve got you covered."
		overlap
	>
		{#snippet title()}Residential <span class="ds-text-gold">Solar</span>{/snippet}
		{#snippet actions()}
			<a href="/contact" class="ds-btn ds-btn-gold ds-btn-lg"
				>Book an appointment <ArrowRight class="size-5" /></a
			>
			<a href="tel:1300457542" class="ds-btn ds-btn-ghost ds-btn-lg"
				><Phone class="size-4" /> 1300 457 542</a
			>
		{/snippet}
	</PageHero>

	<StatCards />

	<!-- Intro -->
	<section id="about" class="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 sm:py-32 lg:px-10">
		<div class="grid gap-10 lg:grid-cols-12 lg:gap-16">
			<div class="lg:col-span-6" use:reveal>
				<p class="ds-eyebrow">For your home</p>
				<h2 class="ds-h2 mt-5 !text-[clamp(1.75rem,1.4vw+1.25rem,2.5rem)] text-white">
					With residential solar, you can save a huge chunk on your electricity bills, go fully
					electric and <span class="ds-text-gold">even get off grid.</span>
				</h2>
			</div>
			<div class="space-y-6 lg:col-span-6" use:reveal={REVEAL.lede}>
				<p class="ds-lead text-zinc-200">
					Whether you need solar panels for your home or business, we have the expertise to design and
					install a system that meets your specific requirements.
				</p>
				<p class="text-zinc-400">
					We understand that every property is unique, and energy consumption patterns vary. Our team
					will collaborate with you to assess your energy needs and recommend the appropriate size
					system for your residential or commercial property.
				</p>
				<p class="text-zinc-400">
					Our installation services are comprehensive to your specific requirements. We have
					experience in installing systems of all sizes, from small residential setups to large-scale
					commercial installations. Our trained professionals accredited by Solar Accreditation
					Australia (SAA) will guarantee that your solar panels are properly and effectively fitted,
					maximising their energy output potential. Solar energy not only helps you save on your
					electricity bills but also contributes to a greener and more sustainable future.
				</p>
				<div class="flex flex-wrap items-center gap-4 pt-4">
					<span class="rounded-inner bg-white p-3">
						<enhanced:img
							class="h-16 w-auto"
							src="/src/lib/assets/images/logos/SEC-member.png"
							alt="Smart Energy Council"
						/>
					</span>
					<span class="rounded-inner bg-white p-3">
						<enhanced:img
							class="h-16 w-auto"
							src="/src/lib/assets/images/logos/CEC.jpg"
							alt="Clean Energy Council"
						/>
					</span>
				</div>
			</div>
		</div>
	</section>

	<!-- Our Services -->
	<section id="services" class="scroll-mt-24 bg-ink-900 py-24 sm:py-32">
		<div class="mx-auto max-w-7xl px-6 lg:px-10">
			<SectionHeader eyebrow="What we offer">
				{#snippet title()}Our services{/snippet}
				{#snippet aside()}
					<p class="font-semibold text-zinc-200">
						At Maximum Solar we offer a range of services to meet the solar energy needs of both
						residential and commercial customers. Our services include solar panel and battery
						installation, as well as electrical (EV) charging installs.
					</p>
				{/snippet}
			</SectionHeader>

			<div class="mt-12 grid gap-4 lg:grid-cols-3">
				{#each services as s, i (s.title)}
					<article
						class="group relative aspect-[4/5] overflow-hidden rounded-card sm:aspect-[16/11] lg:aspect-[3/4]"
						use:reveal={stagger(i)}
					>
						<enhanced:img
							src={s.image}
							alt={s.alt}
							sizes="(min-width: 1024px) 33vw, 100vw"
							class="ds-zoom absolute inset-0 h-full w-full object-cover"
						/>
						<div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/0"></div>
						<div class="absolute inset-x-0 bottom-0 p-6 sm:p-8">
							<h3 class="ds-h2 text-white">{s.title}</h3>
							<p class="mt-3 text-zinc-300">{s.body}</p>
						</div>
					</article>
				{/each}
			</div>

			<div class="mt-12 grid gap-6 text-zinc-400 lg:grid-cols-2 lg:gap-16" use:reveal>
				<p>
					For residential customers, we understand that each household has unique energy consumption
					patterns. That’s why we tailor our solar packages to suit your specific needs.
				</p>
				<p>
					Our team will conduct an in-home consultation to assess your energy requirements and provide
					a comprehensive understanding of the solar industry. We will then explain the benefits of
					switching to solar energy, including cost savings, reduced reliance on the grid, and
					environmental sustainability.
				</p>
			</div>
			<div class="mt-10">
				<a href="/contact" class="ds-btn ds-btn-gold">Book an appointment <ArrowRight class="size-4" /></a>
			</div>
		</div>
	</section>

	<!-- Our Installers -->
	<section id="installers" class="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 sm:py-32 lg:px-10">
		<div class="grid gap-10 lg:grid-cols-12 lg:gap-16">
			<div class="lg:col-span-5" use:reveal>
				<p class="ds-eyebrow">Our team</p>
				<h2 class="ds-h2 mt-5 text-white">Our installers</h2>
			</div>
			<div class="space-y-6 lg:col-span-7" use:reveal={REVEAL.lede}>
				<p class="ds-lead text-zinc-200">
					At Maximum Solar we take pride in having a team of highly skilled and qualified installers
					who are accredited by the Solar Accreditation Australia (SAA). This accreditation ensures
					that we have only the best people working on your solar installation.
				</p>
				<p class="text-zinc-400">
					Our installers have undergone extensive training and assessments to meet the industry
					standards set by the CEC. We believe in delivering quality workmanship to our customers. Our
					installers are experienced professionals who are committed to providing installations of
					the highest standard. We pay attention to every detail and ensure that your solar panels are
					installed correctly and efficiently.
				</p>
				<p class="text-zinc-400">
					To demonstrate our confidence in our work, we offer a 10-year warranty on our workmanship.
					This warranty gives you peace of mind knowing that we stand behind the quality of our
					installations. Safety is a top priority for us.
				</p>
			</div>
		</div>
	</section>

	<!-- Gallery -->
	<section id="gallery" class="scroll-mt-24 pb-24 sm:pb-32">
		<div class="mx-auto max-w-7xl px-6 lg:px-10">
			<SectionHeader eyebrow="Our work">
				{#snippet title()}Previous residential installations{/snippet}
			</SectionHeader>
		</div>
		<div class="mt-12" use:reveal={REVEAL.lede}>
			<Carousel.Root opts={{ loop: true, align: 'center' }} class="w-full">
				<Carousel.Content class="-ml-3 sm:-ml-4">
					{#each gallery as src, i (i)}
						<Carousel.Item class="basis-[85%] pl-3 sm:pl-4 md:basis-3/4 lg:basis-3/5">
							<div class="overflow-hidden rounded-card">
								<enhanced:img
									{src}
									alt="Residential Solar Installation {i + 1}"
									sizes="(min-width: 1024px) 60vw, 85vw"
									class="h-80 w-full object-cover md:h-[36rem]"
								/>
							</div>
						</Carousel.Item>
					{/each}
				</Carousel.Content>
				<div class="mt-8 flex items-center justify-center gap-2">
					<Carousel.Previous
						class="static size-11 translate-y-0 border-0 bg-white/9 text-white hover:bg-white/13 hover:text-white hover:shadow-glow-soft"
					/>
					<Carousel.Next
						class="static size-11 translate-y-0 border-0 bg-white/9 text-white hover:bg-white/13 hover:text-white hover:shadow-glow-soft"
					/>
				</div>
			</Carousel.Root>
		</div>
	</section>

	<!-- EV Chargers -->
	<div class="px-2 sm:px-3">
		<section id="ev-chargers" class="ds-light scroll-mt-24 px-4 py-20 sm:px-8 sm:py-28">
			<div class="mx-auto max-w-7xl lg:px-4">
				<SectionHeader eyebrow="In partnership with Charger Stations Australia" tone="light">
					{#snippet title()}EV Chargers{/snippet}
					{#snippet aside()}
						<p>
							We have an exclusive partnership with Charger Stations Australia providing some of the
							worlds best and most cost effective technology to charge electric vehicles. VIARIS - a
							European designed and manufactured EV charger has many functions that put them ahead of
							the game in the industry.
						</p>
					{/snippet}
				</SectionHeader>

				<!-- Benefits + VIARIS info -->
				<div class="mt-14 grid gap-4 lg:grid-cols-2">
					<div class="overflow-hidden rounded-card" use:reveal>
						<enhanced:img
							class="aspect-[4/3] h-full w-full object-cover"
							src="/src/lib/assets/images/ev-charger-1.jpg"
							alt="EV Charger Installation"
						/>
					</div>
					<div
						class="flex flex-col justify-center rounded-card bg-white p-8 shadow-[0_20px_40px_-30px_rgb(0_0_0/0.25)] sm:p-10"
						use:reveal={stagger(1)}
					>
						<h3 class="ds-h3 text-ink-950">Benefits of an EV charger</h3>
						<p class="mt-3 font-semibold text-zinc-700">Save plenty of money and on carbon emissions.</p>
						<ul class="mt-6 space-y-3">
							{#each evBenefits as b (b)}
								<li class="flex items-start gap-3 text-zinc-700">
									<span class="ds-chip ds-chip-gold mt-0.5 !size-6 !rounded-full"
										><Check class="size-3.5" /></span
									>
									{b}
								</li>
							{/each}
						</ul>
					</div>
					<div
						class="flex flex-col justify-center rounded-card bg-white p-8 shadow-[0_20px_40px_-30px_rgb(0_0_0/0.25)] sm:p-10 lg:order-none"
						use:reveal={stagger(2)}
					>
						<h3 class="ds-h3 text-ink-950">VIARIS EV chargers</h3>
						<p class="mt-3 font-semibold text-zinc-700">Important Information</p>
						<ul class="mt-6 grid gap-3 sm:grid-cols-2">
							{#each viarisInfo as item (item)}
								<li class="flex items-start gap-3 text-sm text-zinc-700">
									<span class="ds-chip ds-chip-gold mt-0.5 !size-6 !rounded-full"
										><Check class="size-3.5" /></span
									>
									{item}
								</li>
							{/each}
						</ul>
					</div>
					<div class="overflow-hidden rounded-card" use:reveal={stagger(3)}>
						<enhanced:img
							class="aspect-[4/3] h-full w-full object-cover"
							src="/src/lib/assets/images/ev-charger-2.jpg"
							alt="House with EV Charger"
						/>
					</div>
				</div>

				<!-- Comparison -->
				<div class="mt-20">
					<h3 class="ds-h2 text-center text-ink-950" use:reveal>Comparison to the market</h3>
					<div class="mx-auto mt-10 grid max-w-5xl gap-4 lg:grid-cols-2">
						<div class="rounded-card bg-ink-950 p-8 text-white sm:p-10" use:reveal>
							<p class="font-heading ds-text-gold text-3xl">VIARIS</p>
							<ul class="mt-6 space-y-4">
								{#each comparison.viaris as item (item)}
									<li class="flex items-start gap-3 text-zinc-200">
										<span class="ds-chip ds-chip-gold mt-0.5 !size-6 !rounded-full"
											><Check class="size-3.5" /></span
										>
										{item}
									</li>
								{/each}
							</ul>
						</div>
						<div class="rounded-card bg-white p-8 sm:p-10" use:reveal={stagger(1)}>
							<p class="font-heading text-3xl text-zinc-400">Market</p>
							<ul class="mt-6 space-y-4">
								{#each comparison.market as item (item)}
									<li class="flex items-start gap-3 text-zinc-600">
										<span
											class="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-zinc-200 text-zinc-500"
											><X class="size-3.5" /></span
										>
										{item}
									</li>
								{/each}
							</ul>
						</div>
					</div>
					<div class="mt-12 text-center">
						<a href="/contact" class="ds-btn ds-btn-ink ds-btn-lg"
							>Book an appointment <ArrowRight class="size-5" /></a
						>
					</div>
				</div>
			</div>
		</section>
	</div>

	<!-- Process -->
	<section class="px-2 pt-16 sm:px-3 sm:pt-24">
		<div class="relative isolate mx-auto overflow-hidden rounded-panel px-6 py-24 text-center sm:py-32">
			<enhanced:img
				src="/src/lib/assets/images/residential-solar-4.jpg"
				alt=""
				sizes="100vw"
				class="absolute inset-0 -z-20 h-full w-full object-cover"
			/>
			<div class="absolute inset-0 -z-10 bg-ink-950/60"></div>
			<div class="mx-auto max-w-4xl" use:reveal>
				<p class="ds-eyebrow">The process</p>
				<h2 class="ds-h1 mt-6 text-white">
					Curious about how it all works? <span class="ds-text-gold">Check out our process.</span>
				</h2>
				<div class="mt-10">
					<a href="/the-process" class="ds-btn ds-btn-gold ds-btn-lg"
						>Our process <ArrowRight class="size-5" /></a
					>
				</div>
			</div>
		</div>
	</section>

	<QuoteBand />
</div>
