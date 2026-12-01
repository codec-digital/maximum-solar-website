<script lang="ts">
	import { reveal, stagger } from '$lib/design-system/reveal';
	import {
		Carousel,
		CarouselContent,
		CarouselItem,
		CarouselNext,
		CarouselPrevious
	} from '$lib/components/ui/carousel';
	import lauderdale from '$lib/assets/images/community-clubs/logos/lauderdale-football-club.png?enhanced';
	import richmond from '$lib/assets/images/community-clubs/logos/richmond-football-club.jpg?enhanced';
	import whitemore from '$lib/assets/images/community-clubs/logos/whitemore-warriors-cricket-club.jpg?enhanced';
	import kingborough from '$lib/assets/images/community-clubs/logos/kingborough-lions-united-fc.png?enhanced';
	import hobartCity from '$lib/assets/images/community-clubs/logos/hobart-city-fc.png?enhanced';
	import bracknell from '$lib/assets/images/community-clubs/logos/bracknell-football-club.png?enhanced';
	import football1 from '$lib/assets/images/community-clubs/images/football-match-1.jpg?enhanced';
	import football2 from '$lib/assets/images/community-clubs/images/football-match-2.jpg?enhanced';
	import football3 from '$lib/assets/images/community-clubs/images/football-match-3.jpg?enhanced';
	import football4 from '$lib/assets/images/community-clubs/images/football-match-4.jpg?enhanced';
	import soccer1 from '$lib/assets/images/community-clubs/images/soccer-match-1.jpg?enhanced';
	import soccer2 from '$lib/assets/images/community-clubs/images/soccer-match-2.jpg?enhanced';

	// `bleed` logos come with their own background, so they fill the tile edge to edge
	const clubs = [
		{ name: 'Lauderdale Football Club', logo: lauderdale, bleed: true },
		{ name: 'Richmond Football Club (TAS)', logo: richmond, bleed: true },
		{ name: 'Whitemore Warriors Cricket Club', logo: whitemore },
		{ name: 'Kingborough Lions United Football Club', logo: kingborough },
		{ name: 'Hobart City Football Club', logo: hobartCity },
		{ name: 'Bracknell Football Club', logo: bracknell }
	];

	const photos = [
		{
			src: soccer1,
			alt: 'A soccer player celebrating with arms outstretched in front of Maximum Solar signage'
		},
		{
			src: football3,
			alt: 'A women’s football match with a Maximum Solar sign on the boundary fence'
		},
		{
			src: football2,
			alt: 'Footballers contesting a mark in front of Maximum Solar boundary signage'
		},
		{
			src: soccer2,
			alt: 'A soccer player raising both arms in front of Maximum Solar banners'
		},
		{
			src: football4,
			alt: 'A football match in play with a Maximum Solar sign on the boundary fence'
		},
		{
			src: football1,
			alt: 'Football players and an umpire beside Maximum Solar banners on the ground fence'
		}
	];
</script>

<section class="bg-ink-900 px-6 py-24 text-center sm:py-32 lg:px-10">
	<div class="mx-auto max-w-3xl" use:reveal>
		<p class="ds-eyebrow">Community</p>
		<h2 class="ds-h2 mt-5 text-white">Community clubs we support</h2>
		<p class="ds-lead mx-auto mt-6 max-w-2xl text-zinc-400">
			We’re proud to back local Tasmanian sport, on the field and off it.
		</p>
	</div>

	<ul class="mx-auto mt-14 grid max-w-6xl grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-6">
		{#each clubs as club, i (club.name)}
			<li class="flex flex-col items-center" use:reveal={stagger(i)}>
				<div
					class="aspect-square w-full max-w-44 overflow-hidden rounded-card bg-white {club.bleed
						? ''
						: 'p-4'}"
				>
					<enhanced:img
						src={club.logo}
						alt="{club.name} logo"
						sizes="176px"
						class="h-full w-full {club.bleed ? 'object-cover' : 'object-contain'}"
					/>
				</div>
				<p class="mt-4 max-w-44 text-sm font-semibold text-balance text-zinc-300">{club.name}</p>
			</li>
		{/each}
	</ul>

	<div class="-mx-6 mt-16 max-w-screen-2xl sm:mx-auto">
		<Carousel opts={{ align: 'start', loop: true }}>
			<CarouselContent class="ml-0 sm:-ml-4">
				{#each photos as photo (photo.alt)}
					<CarouselItem class="basis-auto pl-6 sm:pl-4">
						<enhanced:img
							src={photo.src}
							alt={photo.alt}
							sizes="(min-width: 1024px) 576px, 336px"
							class="h-56 w-auto rounded-card sm:h-80 lg:h-96"
						/>
					</CarouselItem>
				{/each}
			</CarouselContent>
			<div class="mt-8 flex items-center justify-center gap-2">
				<CarouselPrevious
					class="static size-11 translate-y-0 border-0 bg-white/9 text-white hover:bg-white/13 hover:text-white hover:shadow-glow-soft"
				/>
				<CarouselNext
					class="static size-11 translate-y-0 border-0 bg-white/9 text-white hover:bg-white/13 hover:text-white hover:shadow-glow-soft"
				/>
			</div>
		</Carousel>
	</div>
</section>
