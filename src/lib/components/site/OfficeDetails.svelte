<script lang="ts">
	import { Mail, MapPin, Phone } from '@lucide/svelte';
	import Map from '$lib/components/Map.svelte';
	import { reveal, stagger } from '$lib/design-system/reveal';

	/** Office addresses + direct contact, with the interactive map. */
	const offices = [
		{
			name: 'Hobart',
			href: 'https://www.google.com/maps/place/Maximum+Solar/@-42.8596256,147.3901282,1149m/data=!3m3!1e3!4b1!5s0xaa6e7506c947d77d:0x50837726367d10e0!4m6!3m5!1s0xaa6e75cf1732d60d:0x4baa3a0e617bda0!8m2!3d-42.8596256!4d147.3927031!16s%2Fg%2F11y2k5_dg5?entry=ttu&g_ep=EgoyMDI2MDMwMi4wIKXMDSoASAFQAw%3D%3D',
			lines: ['Warehouse 3, Lot 4/21 South Arm Hwy', 'Mornington TAS', '7018']
		},
		{
			name: 'Melbourne',
			href: 'https://www.google.com/maps/search/?api=1&query=4+Expo+Court,+Mount+Waverley+VIC+3149',
			lines: ['4 Expo Court', 'Mount Waverley VIC', '3149']
		}
	];
</script>

<section class="px-2 pb-16 sm:px-3 sm:pb-24">
	<div class="mx-auto grid max-w-7xl gap-3 lg:grid-cols-12 lg:gap-4">
		<div class="min-h-96 overflow-hidden rounded-panel lg:col-span-8" use:reveal>
			<Map />
		</div>
		<div class="grid gap-3 lg:col-span-4 lg:gap-4">
			{#each offices as o, i (o.name)}
				<a
					href={o.href}
					target="_blank"
					rel="noopener"
					class="group ds-card ds-card-hover flex items-start gap-4 p-6"
					use:reveal={stagger(i)}
				>
					<span class="ds-chip ds-chip-gold"><MapPin class="size-5" /></span>
					<span>
						<span class="font-heading block text-3xl text-white">{o.name}</span>
						<span class="mt-2 block text-sm leading-6 text-zinc-400">
							{#each o.lines as line (line)}{line}<br />{/each}
						</span>
					</span>
				</a>
			{/each}
			<div class="ds-card flex flex-col gap-4 p-6" use:reveal={stagger(2)}>
				<p class="font-heading text-3xl text-white">Contact</p>
				<a
					href="mailto:info@maximumsolar.com.au"
					class="flex items-center gap-3 text-sm text-zinc-300 transition hover:text-white"
					><Mail class="size-4 text-gold-400" /> info@maximumsolar.com.au</a
				>
				<a
					href="tel:1300457542"
					class="flex items-center gap-3 text-sm text-zinc-300 transition hover:text-white"
					><Phone class="size-4 text-gold-400" /> 1300 457 542</a
				>
			</div>
		</div>
	</div>
</section>
