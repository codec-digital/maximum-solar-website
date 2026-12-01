<script lang="ts">
	import { page } from '$app/state';
	import { afterNavigate } from '$app/navigation';
	import { slide, fly } from 'svelte/transition';
	import {
		ArrowRight,
		Banknote,
		BatteryCharging,
		CalendarCheck,
		ChevronDown,
		ClipboardCheck,
		House,
		Menu,
		Phone,
		PlugZap,
		Power,
		Tractor,
		Wrench,
		X
	} from '@lucide/svelte';
	import { recentPosts } from '$lib/recent-posts';
	import { blogImage } from '$lib/blog/images';

	const maintenanceServices = [
		{ name: 'System Inspections', href: '/system-inspections', icon: ClipboardCheck },
		{ name: 'Maintenance Plans', href: '/maintenance-plans', icon: CalendarCheck },
		{ name: 'Home Maintenance', href: '/home-maintenance', icon: House },
		{ name: 'Solar Maintenance', href: '/solar-maintenance', icon: Wrench }
	];
	const otherServices = [
		{ name: 'Battery Storage', href: '/battery-storage', icon: BatteryCharging },
		{ name: 'Off-Grid Solar', href: '/off-grid-solar-tasmania', icon: Power },
		{ name: 'Farm & Rural Solar', href: '/farm-solar-tasmania', icon: Tractor },
		{ name: 'EV Charging', href: '/ev-charging-solar', icon: PlugZap },
		{ name: 'Solar Rebates', href: '/solar-rebates-tasmania', icon: Banknote }
	];
	const serviceGroups = [
		{ title: 'Maintenance', items: maintenanceServices },
		{ title: 'Other Services', items: otherServices }
	];
	const aboutLinks = [
		{ name: 'The Process', href: '/the-process' },
		{ name: 'Financial Incentives', href: '/financial-incentives' },
		{ name: 'Careers', href: '/careers' }
	];

	function formatDate(d: string) {
		return new Date(d).toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' });
	}

	type OpenMenu = 'services' | 'about' | 'articles' | null;
	let open = $state<OpenMenu>(null);
	let mobileOpen = $state(false);
	let scrollY = $state(0);
	let closeTimer: ReturnType<typeof setTimeout> | undefined;

	// The homepage hero shows the big hanging logo, so the compact lion mark
	// in the pill stays tucked away until the visitor scrolls past it.
	const heroLogo = $derived(page.url.pathname === '/');
	const scrolled = $derived(scrollY > 120);
	const showLogo = $derived(!heroLogo || scrolled || mobileOpen);

	function openMenu(m: OpenMenu) {
		clearTimeout(closeTimer);
		open = m;
	}
	function scheduleClose() {
		clearTimeout(closeTimer);
		closeTimer = setTimeout(() => (open = null), 140);
	}
	function onKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape') {
			open = null;
			mobileOpen = false;
		}
	}
	afterNavigate(() => {
		open = null;
		mobileOpen = false;
	});

	const triggerClass =
		'flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-zinc-200 transition hover:bg-white/8 hover:text-white';
	const activeClass = 'bg-white/10 text-white';
</script>

<svelte:window bind:scrollY onkeydown={onKeydown} />

<div
	class="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-end px-3 sm:top-4 lg:justify-center"
>
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<nav
		aria-label="Global"
		class="pointer-events-auto relative"
		onmouseleave={scheduleClose}
		onmouseenter={() => clearTimeout(closeTimer)}
	>
		<div
			class="ds-glass flex items-center gap-1 rounded-full p-1.5 transition-[background-color] duration-300 {scrolled
				? 'bg-[rgb(10_10_11/0.82)]'
				: ''}"
		>
			<!-- Compact lion mark (links home) -->
			<a
				href="/"
				aria-label="Maximum Solar home"
				class="flex items-center overflow-hidden rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] {showLogo
					? 'max-w-14 px-2.5 opacity-100'
					: 'pointer-events-none max-w-0 px-0 opacity-0'}"
				tabindex={showLogo ? 0 : -1}
			>
				<enhanced:img src="/src/lib/assets/images/lion-mark.png" alt="" class="h-8 w-auto shrink-0" />
			</a>
			<span
				class="hidden h-6 w-px bg-white/15 transition-opacity lg:block {showLogo
					? 'opacity-100'
					: 'opacity-0'}"
			></span>

			<!-- Desktop links -->
			<div class="hidden items-center gap-0.5 lg:flex">
				<button
					type="button"
					aria-expanded={open === 'services'}
					aria-haspopup="true"
					onmouseenter={() => openMenu('services')}
					onclick={() => (open = open === 'services' ? null : 'services')}
					class="{triggerClass} {open === 'services' ? activeClass : ''}"
				>
					Services
					<ChevronDown
						class="size-4 transition-transform duration-300 {open === 'services' ? 'rotate-180' : ''}"
					/>
				</button>
				<button
					type="button"
					aria-expanded={open === 'about'}
					aria-haspopup="true"
					onmouseenter={() => openMenu('about')}
					onclick={() => (open = open === 'about' ? null : 'about')}
					class="{triggerClass} {open === 'about' ? activeClass : ''}"
				>
					About
					<ChevronDown
						class="size-4 transition-transform duration-300 {open === 'about' ? 'rotate-180' : ''}"
					/>
				</button>
				<a
					href="/blog"
					onmouseenter={() => openMenu('articles')}
					class="{triggerClass} {open === 'articles' ? activeClass : ''}"
				>
					Articles
					<ChevronDown
						class="size-4 transition-transform duration-300 {open === 'articles' ? 'rotate-180' : ''}"
					/>
				</a>
				<a href="/faq" onmouseenter={scheduleClose} class={triggerClass}>FAQ</a>
				<a href="/contact" onmouseenter={scheduleClose} class={triggerClass}>Contact</a>
			</div>

			<span class="mx-1 hidden h-6 w-px bg-white/15 lg:block"></span>
			<a
				href="tel:1300457542"
				class="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-white transition hover:text-gold-300 xl:flex"
			>
				<Phone class="size-4" /> 1300 457 542
			</a>
			<a href="/contact" class="ds-btn ds-btn-gold ds-btn-sm">
				Free quote <ArrowRight class="size-4" />
			</a>

			<!-- Mobile toggle -->
			<button
				type="button"
				class="ds-btn ds-btn-ghost ds-btn-sm ds-btn-icon !w-10 lg:hidden"
				aria-expanded={mobileOpen}
				aria-label={mobileOpen ? 'Close main menu' : 'Open main menu'}
				onclick={() => (mobileOpen = !mobileOpen)}
			>
				{#if mobileOpen}<X class="size-5" />{:else}<Menu class="size-5" />{/if}
			</button>
		</div>

		<!-- Desktop mega menus -->
		{#if open}
			<div
				transition:fly={{ y: -8, duration: 220 }}
				class="absolute top-full left-1/2 mt-3 hidden -translate-x-1/2 lg:block"
			>
				<div class="ds-glass overflow-hidden rounded-card bg-[rgb(10_10_11/0.9)]">
					{#if open === 'services'}
						<div class="grid w-[780px] grid-cols-[1.05fr_1fr] gap-3 p-3">
							<div class="grid grid-rows-2 gap-3">
								{#each [{ name: 'Residential Solar', href: '/residential-solar', img: 'residential' }, { name: 'Commercial Solar', href: '/commercial-solar', img: 'commercial' }] as card (card.href)}
									<a
										href={card.href}
										class="group relative block h-full min-h-40 overflow-hidden rounded-inner"
									>
										{#if card.img === 'residential'}
											<enhanced:img
												src="/src/lib/assets/images/residential-solar-1.jpg"
												alt="Residential Solar"
												class="ds-zoom absolute inset-0 h-full w-full object-cover"
											/>
										{:else}
											<enhanced:img
												src="/src/lib/assets/images/commercial-solar.jpg"
												alt="Commercial Solar"
												class="ds-zoom absolute inset-0 h-full w-full object-cover"
											/>
										{/if}
										<div
											class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
										></div>
										<div class="absolute inset-x-4 bottom-3 flex items-end justify-between">
											<span class="font-heading text-2xl text-white">{card.name}</span>
											<span class="ds-arrow !h-9 !w-9"><ArrowRight class="size-4" /></span>
										</div>
									</a>
								{/each}
							</div>
							<div class="grid gap-4 p-3">
								{#each serviceGroups as { title, items } (title)}
									<div>
										<p
											class="mb-1.5 px-2 text-[11px] font-semibold tracking-[0.14em] text-zinc-500 uppercase"
										>
											{title}
										</p>
										{#each items as s (s.href)}
											<a
												href={s.href}
												class="group flex items-center gap-3 rounded-inner px-2 py-1.5 text-sm text-zinc-200 transition hover:bg-white/6 hover:text-white"
											>
												<span class="ds-chip ds-chip-hover !h-8 !w-8 !rounded-[10px]">
													<s.icon class="size-4" />
												</span>
												{s.name}
											</a>
										{/each}
									</div>
								{/each}
							</div>
						</div>
					{:else if open === 'about'}
						<div class="grid w-[720px] grid-cols-3 gap-3 p-3">
							{#each aboutLinks as a, i (a.href)}
								<a href={a.href} class="group relative block h-40 overflow-hidden rounded-inner">
									{#if i === 0}
										<enhanced:img
											src="/src/lib/assets/images/the-process.jpg"
											alt="The Process"
											class="ds-zoom absolute inset-0 h-full w-full object-cover"
										/>
									{:else if i === 1}
										<enhanced:img
											src="/src/lib/assets/images/financial-incentives.jpg"
											alt="Financial Incentives"
											class="ds-zoom absolute inset-0 h-full w-full object-cover"
										/>
									{:else}
										<enhanced:img
											src="/src/lib/assets/images/careers.jpg"
											alt="Careers"
											class="ds-zoom absolute inset-0 h-full w-full object-cover"
										/>
									{/if}
									<div
										class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
									></div>
									<span class="font-heading absolute inset-x-4 bottom-3 text-xl text-white"
										>{a.name}</span
									>
								</a>
							{/each}
						</div>
					{:else}
						<div class="w-[720px] p-3">
							<div class="grid grid-cols-3 gap-3">
								{#each recentPosts as post (post.slug)}
									<a href="/blog/{post.slug}" class="group block">
										<div class="relative h-32 overflow-hidden rounded-inner">
											<img
												src={blogImage(post.image).thumb}
												loading="lazy"
												width="800"
												height="500"
												alt={post.imageAlt ?? post.title}
												class="ds-zoom absolute inset-0 h-full w-full object-cover"
											/>
											<div
												class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
											></div>
											<span
												class="absolute inset-x-3 bottom-2.5 line-clamp-2 text-sm font-semibold text-white"
												>{post.title}</span
											>
										</div>
										<p class="mt-2 px-1 text-xs text-zinc-500">{formatDate(post.publishedAt)}</p>
									</a>
								{/each}
							</div>
							<a
								href="/blog"
								class="mt-3 flex items-center gap-2 rounded-inner px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-white/6 hover:text-gold-300"
							>
								View all articles <ArrowRight class="size-4" />
							</a>
						</div>
					{/if}
				</div>
			</div>
		{/if}

		<!-- Mobile panel -->
		{#if mobileOpen}
			<div
				transition:slide={{ duration: 260 }}
				class="ds-glass absolute top-full right-0 mt-3 w-[min(22rem,calc(100vw-1.5rem))] overflow-hidden rounded-card bg-[rgb(10_10_11/0.94)] lg:hidden"
			>
				<div class="max-h-[70vh] overflow-y-auto p-3">
					<div class="grid grid-cols-2 gap-2">
						<a
							href="/residential-solar"
							class="font-heading rounded-inner bg-white/5 p-3 text-lg text-white">Residential Solar</a
						>
						<a href="/commercial-solar" class="font-heading rounded-inner bg-white/5 p-3 text-lg text-white"
							>Commercial Solar</a
						>
					</div>
					{#each serviceGroups as { title, items } (title)}
						<p
							class="mt-4 mb-1 px-2 text-[11px] font-semibold tracking-[0.14em] text-zinc-500 uppercase"
						>
							{title}
						</p>
						{#each items as s (s.href)}
							<a
								href={s.href}
								class="group flex items-center gap-3 rounded-inner px-2 py-2 text-[15px] text-zinc-200 active:bg-white/8"
							>
								<span class="ds-chip ds-chip-hover !h-8 !w-8 !rounded-[10px]"
									><s.icon class="size-4" /></span
								>
								{s.name}
							</a>
						{/each}
					{/each}
					<p
						class="mt-4 mb-1 px-2 text-[11px] font-semibold tracking-[0.14em] text-zinc-500 uppercase"
					>
						About
					</p>
					{#each aboutLinks as l (l.href)}
						<a
							href={l.href}
							class="block rounded-inner px-2 py-2.5 text-[15px] text-zinc-200 active:bg-white/8"
							>{l.name}</a
						>
					{/each}
					<div class="mt-2 grid border-t border-white/10 pt-2">
						<a
							href="/blog"
							class="rounded-inner px-2 py-2.5 text-[15px] font-semibold text-white active:bg-white/8"
							>Articles</a
						>
						<a
							href="/faq"
							class="rounded-inner px-2 py-2.5 text-[15px] font-semibold text-white active:bg-white/8"
							>FAQ</a
						>
						<a
							href="/contact"
							class="rounded-inner px-2 py-2.5 text-[15px] font-semibold text-white active:bg-white/8"
							>Contact</a
						>
					</div>
				</div>
				<div class="grid gap-2 border-t border-white/10 p-3">
					<a href="/contact" class="ds-btn ds-btn-gold w-full"
						>Get a free quote <ArrowRight class="size-4" /></a
					>
					<a href="tel:1300457542" class="ds-btn ds-btn-ghost w-full"
						><Phone class="size-4" /> 1300 457 542</a
					>
				</div>
			</div>
		{/if}
	</nav>
</div>
