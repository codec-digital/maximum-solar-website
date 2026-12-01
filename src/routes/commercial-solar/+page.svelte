<script lang="ts">
	import Seo from '$lib/components/SEO.svelte';
	import ProjectVideo from '$lib/components/ProjectVideo.svelte';
	import ContactDialog from '$lib/components/home/ContactDialog.svelte';
	import PageHero from '$lib/components/site/PageHero.svelte';
	import StatCards from '$lib/components/site/StatCards.svelte';
	import SectionHeader from '$lib/components/site/SectionHeader.svelte';
	import QuoteBand from '$lib/components/site/QuoteBand.svelte';
	import { reveal, REVEAL, stagger } from '$lib/design-system/reveal';
	import {
		ArrowRight,
		BadgeCheck,
		BookOpen,
		CheckCircle2,
		GraduationCap,
		HardHat,
		Phone,
		Wrench
	} from '@lucide/svelte';

	import heroImage from '$lib/assets/images/commercial-solar.jpg?enhanced';

	const loanBenefits = [
		'No additional interest charges',
		'Flexible repayment options',
		'Help claiming the rebates your business is eligible for'
	];

	const steps = [
		{
			title: 'Detailed Analysis',
			body: 'Maximum Solar will meet with your key stakeholders, assess the needs of the business and the viability of the install through site inspections.',
			video: {
				src: '/videos/commercial-collins-st-hobart.mp4',
				poster: '/videos/commercial-collins-st-hobart-poster.jpg',
				label:
					'Drone footage of a rooftop commercial solar installation on Collins St in the Hobart CBD'
			}
		},
		{
			title: 'High Quality Installation',
			body: 'Once the solution has been agreed upon, our Solar Accreditation Australia accredited installers will fit your commercial system to the highest standards.',
			video: {
				src: '/videos/commercial-kfc.mp4',
				poster: '/videos/commercial-kfc-poster.jpg',
				label: 'Drone footage of a rooftop commercial solar installation on a KFC restaurant'
			}
		}
	];

	const installerPoints = [
		{
			icon: BadgeCheck,
			title: 'SAA Accredited',
			body: 'Our installers are accredited by Solar Accreditation Australia (SAA), ensuring only the best people work on your installation.'
		},
		{
			icon: GraduationCap,
			title: 'Trained to CEC Standards',
			body: 'Our team has undergone extensive training and assessments to meet the industry standards set by the CEC.'
		},
		{
			icon: Wrench,
			title: '10-Year Workmanship Warranty',
			body: 'To demonstrate our confidence in our work, we stand behind every installation with a 10-year warranty on workmanship.'
		},
		{
			icon: HardHat,
			title: 'Safety First',
			body: 'Safety is a top priority. We pay attention to every detail so your panels are installed correctly and efficiently.'
		}
	];
</script>

<Seo
	title="Commercial Solar Solutions - Large Scale Solar Installation Tasmania"
	description="Professional commercial solar installations for Tasmanian businesses. Reduce operating costs with large-scale solar systems. Expert design, CEC-accredited installers, and up to $10,000 interest-free loans available."
	keywords="commercial solar Tasmania, business solar panels, large scale solar installation, commercial solar systems Hobart, solar for business, industrial solar panels, commercial renewable energy"
	type="WebPage"
/>

<div class="ds overflow-x-clip">
	<PageHero
		eyebrow="Commercial solar · Tasmania"
		image={heroImage}
		imageAlt="Commercial solar panel installation on a business rooftop"
		lead="Large, commercial grade installations to subsidise your business expenses and keep you running, for longer."
		overlap
	>
		{#snippet title()}Commercial <span class="ds-text-gold">Solar</span>{/snippet}
		{#snippet actions()}
			<ContactDialog variant="gold" label="Get a free quote" />
			<a href="tel:1300457542" class="ds-btn ds-btn-ghost ds-btn-lg"
				><Phone class="size-4" /> Call 1300 457 542</a
			>
		{/snippet}
	</PageHero>

	<StatCards />

	<!-- Intro -->
	<section id="about" class="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 sm:py-32 lg:px-10">
		<div class="grid gap-10 lg:grid-cols-12 lg:gap-16">
			<div class="lg:col-span-5" use:reveal>
				<p class="ds-eyebrow">For business</p>
				<h2 class="ds-h2 mt-5 text-white">Designed around your business</h2>
			</div>
			<div class="space-y-6 lg:col-span-7" use:reveal={REVEAL.lede}>
				<p class="ds-lead text-zinc-200">
					When it comes to commercial solar installations, we have the expertise to design and install
					systems that meet the energy demands of your business.
				</p>
				<p class="text-zinc-400">
					Whether you own a small or a large business, we can create a customised solution that
					maximises energy generation and minimises costs. Our team will work closely with you to
					understand your business goals and develop a solar system that aligns with your objectives.
					In addition to our installation services, we also assist our customers in claiming rebates.
				</p>
				<p class="text-zinc-400">
					Maximum Solar provides a comprehensive range of services to meet the solar energy needs of
					our commercial customers. We tailor our packages to suit your energy consumption patterns
					and provide in-depth consultations to ensure a thorough understanding of the industry and
					its benefits. With our expertise and commitment to customer satisfaction, we are your
					trusted partner in making the switch to solar energy.
				</p>
			</div>
		</div>
	</section>

	<!-- Interest-free loans -->
	<section id="finance" class="px-2 sm:px-3">
		<div class="mx-auto grid max-w-[90rem] overflow-hidden rounded-panel bg-ink-900 lg:grid-cols-2">
			<div class="relative min-h-72 lg:min-h-full">
				<enhanced:img
					class="absolute inset-0 h-full w-full object-cover"
					src="/src/lib/assets/images/commercial-solar-2.jpg"
					alt="Business stakeholders reviewing a commercial building"
					sizes="(min-width: 1024px) 50vw, 100vw"
				/>
			</div>
			<div class="px-6 py-16 sm:px-12 sm:py-20 lg:px-16 lg:py-28" use:reveal>
				<p class="ds-eyebrow">Finance options</p>
				<h2 class="ds-h2 mt-5 text-white">
					Interest-free loans up to <span class="ds-text-gold">$10,000</span>
				</h2>
				<p class="ds-lead mt-6 max-w-lg text-zinc-300">
					This allows you to finance your solar installation without paying any additional interest
					charges. With flexible repayment options, you can enjoy the benefits of solar energy
					without feeling out of pocket.
				</p>
				<ul class="mt-8 space-y-3">
					{#each loanBenefits as benefit (benefit)}
						<li class="flex items-center gap-3 text-zinc-200">
							<CheckCircle2 class="size-5 shrink-0 text-gold-400" />
							{benefit}
						</li>
					{/each}
				</ul>
				<div class="mt-10">
					<ContactDialog variant="gold" size="md" label="Get a free quote" />
				</div>
			</div>
		</div>
	</section>

	<!-- How we deliver -->
	<section id="how-we-work" class="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 sm:py-32 lg:px-10">
		<SectionHeader eyebrow="How we work">
			{#snippet title()}How we deliver commercial projects{/snippet}
		</SectionHeader>

		<div class="mt-14 grid gap-4 lg:grid-cols-2">
			{#each steps as step, i (step.title)}
				<article class="ds-card grid overflow-hidden sm:grid-cols-[minmax(0,15rem)_1fr]" use:reveal={stagger(i)}>
					<ProjectVideo
						src={step.video.src}
						poster={step.video.poster}
						label={step.video.label}
						class="!aspect-[4/5] !rounded-none sm:!aspect-[3/4]"
					/>
					<div class="flex flex-col justify-center p-6 sm:p-8">
						<span class="font-heading ds-text-gold text-5xl">{String(i + 1).padStart(2, '0')}</span>
						<h3 class="ds-h3 mt-6 text-white">{step.title}</h3>
						<p class="mt-3 text-zinc-400">{step.body}</p>
					</div>
				</article>
			{/each}
		</div>
	</section>

	<!-- Our Installers (same raised, dotted background as the homepage "Locally owned" section) -->
	<section id="installers" class="relative scroll-mt-24 bg-ink-900 py-24 sm:py-32">
		<div class="ds-dots pointer-events-none absolute inset-0 opacity-60"></div>
		<div class="relative mx-auto max-w-7xl px-6 lg:px-10">
			<SectionHeader eyebrow="Our team">
				{#snippet title()}Our installers{/snippet}
				{#snippet aside()}
					<p>
						At Maximum Solar we take pride in having a team of highly skilled and qualified
						installers. We believe in delivering quality workmanship to our customers.
					</p>
				{/snippet}
			</SectionHeader>

			<div class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
				{#each installerPoints as point, i (point.title)}
					<div class="ds-card p-6" use:reveal={stagger(i)}>
						<span class="ds-chip ds-chip-gold"><point.icon class="size-5" /></span>
						<h3 class="ds-h3 mt-8 text-white">{point.title}</h3>
						<p class="mt-2 text-sm leading-6 text-zinc-400">{point.body}</p>
					</div>
				{/each}
			</div>

			<!-- Accreditation logos are designed for white, so they sit on white tiles -->
			<div class="mt-16 flex flex-wrap items-center justify-center gap-4 border-t border-white/8 pt-12">
				<span class="rounded-card bg-white p-4">
					<enhanced:img
						class="h-16 w-auto sm:h-20"
						src="/src/lib/assets/images/logos/approved-seller.jpg"
						alt="Clean Energy Council Approved Solar Retailer"
					/>
				</span>
				<span class="rounded-card bg-white p-4">
					<enhanced:img
						class="h-16 w-auto sm:h-20"
						src="/src/lib/assets/images/logos/CEC.jpg"
						alt="Clean Energy Council"
					/>
				</span>
				<span class="rounded-card bg-white p-4">
					<enhanced:img
						class="h-16 w-auto sm:h-20"
						src="/src/lib/assets/images/logos/SEC-member.png"
						alt="Smart Energy Council member"
					/>
				</span>
			</div>
		</div>
	</section>

	<!-- Further reading -->
	<section class="mx-auto max-w-5xl px-6 pt-24 sm:pt-32 lg:px-10">
		<a
			href="/blog/what-commercial-solar-really-costs-and-saves-for-a-tasmanian-business"
			class="group ds-card ds-card-hover flex flex-col gap-6 p-8 sm:flex-row sm:items-center lg:p-10"
			use:reveal
		>
			<span class="ds-chip ds-chip-gold !size-14"><BookOpen class="size-6" /></span>
			<div class="flex-1">
				<p class="ds-eyebrow">Further reading</p>
				<h2 class="ds-h3 mt-4 text-white sm:text-3xl">
					What Commercial Solar Really Costs (and Saves) for a Tasmanian Business
				</h2>
			</div>
			<span class="ds-arrow"><ArrowRight class="size-5" /></span>
		</a>
	</section>

	<QuoteBand
		titleLead="Ready to"
		titleGold="get started?"
		lede="Get a free, no-obligation quote from Tasmania's local solar experts."
	/>
</div>
