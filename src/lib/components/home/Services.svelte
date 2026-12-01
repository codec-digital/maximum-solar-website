<script lang="ts">
	import { ArrowRight, BatteryCharging, CalendarCheck, PlugZap, Power } from '@lucide/svelte';
	import { reveal, REVEAL, stagger } from '$lib/design-system/reveal';

	const moreServices = [
		{
			icon: CalendarCheck,
			title: 'Maintenance Plans',
			body: 'Scheduled cleaning and health checks to keep output high.',
			href: '/maintenance-plans'
		},
		{
			icon: BatteryCharging,
			title: 'Battery Storage',
			body: 'Store your daytime solar and use it after dark.',
			href: '/battery-storage'
		},
		{
			icon: PlugZap,
			title: 'EV Charging',
			body: 'Charge your car from your own roof.',
			href: '/ev-charging-solar'
		},
		{
			icon: Power,
			title: 'Off-Grid Solar',
			body: 'Independent systems for remote and rural properties.',
			href: '/off-grid-solar-tasmania'
		}
	];
</script>

<section class="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-10">
	<div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
		<div class="max-w-2xl" use:reveal>
			<p class="ds-eyebrow">What we do</p>
			<h2 class="ds-h2 mt-5 text-white">Solar for every Tasmanian roof, home or business</h2>
		</div>
		<p class="max-w-md text-zinc-400" use:reveal={REVEAL.lede}>
			We use only tier 1 products known for their quality, reliability and efficiency, backed by
			exceptional warranties for long-term peace of mind.
		</p>
	</div>

	<div class="mt-12 grid gap-4 lg:grid-cols-2">
		{#each [{ title: 'Residential Solar', body: 'Panels, batteries and inverters sized to your home and the way you use power.', href: '/residential-solar', img: 'res' }, { title: 'Commercial Solar', body: 'Large, commercial grade installations to subsidise your business expenses and keep you running, for longer.', href: '/commercial-solar', img: 'com' }] as card, i (card.href)}
			<a
				href={card.href}
				class="group relative block aspect-[4/3] overflow-hidden rounded-card sm:aspect-[16/11]"
				use:reveal={stagger(i)}
			>
				{#if card.img === 'res'}
					<enhanced:img
						src="/src/lib/assets/images/residential-solar-1.jpg"
						alt="Solar panels on a lakeside Tasmanian home"
						class="ds-zoom absolute inset-0 h-full w-full object-cover"
					/>
				{:else}
					<enhanced:img
						src="/src/lib/assets/images/commercial-solar.jpg"
						alt="Installer checking a commercial rooftop solar system"
						class="ds-zoom absolute inset-0 h-full w-full object-cover"
					/>
				{/if}
				<div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/0"></div>
				<div class="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 sm:p-8">
					<div>
						<h3 class="ds-h2 text-white">{card.title}</h3>
						<p class="mt-3 max-w-md text-zinc-300">{card.body}</p>
					</div>
					<span class="ds-arrow !h-12 !w-12"><ArrowRight class="size-5" /></span>
				</div>
			</a>
		{/each}
	</div>

	<div class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
		{#each moreServices as s, i (s.href)}
			<a href={s.href} class="group ds-card ds-card-hover flex flex-col p-6" use:reveal={stagger(i)}>
				<span class="ds-chip ds-chip-gold"><s.icon class="size-5" /></span>
				<h3 class="ds-h3 mt-8 text-white">{s.title}</h3>
				<p class="mt-2 flex-1 text-sm text-zinc-400">{s.body}</p>
				<span class="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-300">
					Learn more <ArrowRight class="size-4 transition-transform group-hover:translate-x-1" />
				</span>
			</a>
		{/each}
	</div>
</section>
