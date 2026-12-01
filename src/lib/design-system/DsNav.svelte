<script lang="ts">
	import {
		ArrowRight,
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
	import { slide, fly } from 'svelte/transition';

	/** When true (homepage), the compact logo stays hidden until the user scrolls past the hero logo. */
	let { heroLogo = false }: { heroLogo?: boolean } = $props();

	const maintenance = [
		{ name: 'System Inspections', href: '/system-inspections', icon: ClipboardCheck },
		{ name: 'Maintenance Plans', href: '/maintenance-plans', icon: CalendarCheck },
		{ name: 'Home Maintenance', href: '/home-maintenance', icon: House },
		{ name: 'Solar Maintenance', href: '/solar-maintenance', icon: Wrench }
	];
	const other = [
		{ name: 'Battery Storage', href: '/battery-storage', icon: BatteryCharging },
		{ name: 'Off-Grid Solar', href: '/off-grid-solar-tasmania', icon: Power },
		{ name: 'Farm & Rural Solar', href: '/farm-solar-tasmania', icon: Tractor },
		{ name: 'EV Charging', href: '/ev-charging-solar', icon: PlugZap }
	];
	const about = [
		{ name: 'The Process', href: '/the-process', body: 'How an install runs, start to finish' },
		{
			name: 'Financial Incentives',
			href: '/financial-incentives',
			body: 'Rebates and loans you may qualify for'
		},
		{ name: 'Careers', href: '/careers', body: 'Join the Maximum Solar team' }
	];

	type OpenMenu = 'services' | 'about' | null;
	const menuTriggers: { key: Exclude<OpenMenu, null>; label: string }[] = [
		{ key: 'services', label: 'Services' },
		{ key: 'about', label: 'About' }
	];
	const plainLinks = [
		{ href: '/blog', label: 'Articles' },
		{ href: '/faq', label: 'FAQ' },
		{ href: '/contact', label: 'Contact' }
	];
	const serviceGroups = [
		{ title: 'Maintenance', items: maintenance },
		{ title: 'More services', items: other }
	];
	const mobileLinks = [
		...about.map((a) => ({ name: a.name, href: a.href })),
		{ name: 'Articles', href: '/blog' },
		{ name: 'FAQ', href: '/faq' },
		{ name: 'Contact', href: '/contact' }
	];
	let open = $state<OpenMenu>(null);
	let mobileOpen = $state(false);
	let scrollY = $state(0);
	let closeTimer: ReturnType<typeof setTimeout> | undefined;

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
</script>

<svelte:window bind:scrollY onkeydown={onKeydown} />

<div
	class="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-end px-3 sm:top-4 lg:justify-center"
>
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<nav
		aria-label="Main"
		class="pointer-events-auto relative"
		onmouseleave={scheduleClose}
		onmouseenter={() => clearTimeout(closeTimer)}
	>
		<div
			class="ds-glass flex items-center gap-1 rounded-full p-1.5 transition-[background-color] duration-300 {scrolled
				? 'bg-[rgb(10_10_11/0.82)]'
				: ''}"
		>
			<!-- Compact logo: collapses away while the big hero logo is on screen -->
			<a
				href="#top"
				aria-label="Maximum Solar home"
				class="flex items-center overflow-hidden rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] {showLogo
					? 'max-w-14 px-2.5 opacity-100'
					: 'pointer-events-none max-w-0 px-0 opacity-0'}"
				tabindex={showLogo ? 0 : -1}
			>
				<enhanced:img
					src="/src/lib/assets/images/design-test/lion-mark.png"
					alt=""
					class="h-8 w-auto shrink-0"
				/>
			</a>
			<span
				class="hidden h-6 w-px bg-white/15 transition-opacity lg:block {showLogo
					? 'opacity-100'
					: 'opacity-0'}"
			></span>

			<!-- Desktop links -->
			<div class="hidden items-center gap-0.5 lg:flex">
				{#each menuTriggers as { key, label } (key)}
					<button
						type="button"
						aria-expanded={open === key}
						aria-haspopup="true"
						onmouseenter={() => openMenu(key)}
						onclick={() => (open = open === key ? null : key)}
						class="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-zinc-200 transition hover:bg-white/8 hover:text-white {open ===
						key
							? 'bg-white/10 text-white'
							: ''}"
					>
						{label}
						<ChevronDown
							class="size-4 transition-transform duration-300 {open === key ? 'rotate-180' : ''}"
						/>
					</button>
				{/each}
				{#each plainLinks as { href, label } (href)}
					<a
						{href}
						onmouseenter={scheduleClose}
						class="rounded-full px-4 py-2 text-sm font-semibold text-zinc-200 transition hover:bg-white/8 hover:text-white"
						>{label}</a
					>
				{/each}
			</div>

			<span class="mx-1 hidden h-6 w-px bg-white/15 lg:block"></span>
			<a
				href="tel:1300457542"
				class="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-white transition hover:text-[var(--ds-gold-300)] xl:flex"
			>
				<Phone class="size-4" /> 1300 457 542
			</a>
			<a href="#quote" class="ds-btn ds-btn-gold ds-btn-sm">
				Free quote <ArrowRight class="size-4" />
			</a>

			<!-- Mobile toggle -->
			<button
				type="button"
				class="ds-btn ds-btn-ghost ds-btn-sm ds-btn-icon !w-10 lg:hidden"
				aria-expanded={mobileOpen}
				aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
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
				<div class="ds-glass overflow-hidden rounded-[var(--ds-radius-card)] bg-[rgb(10_10_11/0.9)]">
					{#if open === 'services'}
						<div class="grid w-[760px] grid-cols-[1.1fr_1fr] gap-3 p-3">
							<div class="grid grid-rows-2 gap-3">
								<a
									href="/residential-solar"
									class="group relative block h-full min-h-36 overflow-hidden rounded-[var(--ds-radius-inner)]"
								>
									<enhanced:img
										src="/src/lib/assets/images/residential-solar-1.jpg"
										alt=""
										class="ds-zoom absolute inset-0 h-full w-full object-cover"
									/>
									<div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"></div>
									<div class="absolute inset-x-4 bottom-3 flex items-end justify-between">
										<span class="font-heading text-2xl text-white">Residential Solar</span>
										<span class="ds-arrow !h-9 !w-9"><ArrowRight class="size-4" /></span>
									</div>
								</a>
								<a
									href="/commercial-solar"
									class="group relative block h-full min-h-36 overflow-hidden rounded-[var(--ds-radius-inner)]"
								>
									<enhanced:img
										src="/src/lib/assets/images/commercial-solar.jpg"
										alt=""
										class="ds-zoom absolute inset-0 h-full w-full object-cover"
									/>
									<div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"></div>
									<div class="absolute inset-x-4 bottom-3 flex items-end justify-between">
										<span class="font-heading text-2xl text-white">Commercial Solar</span>
										<span class="ds-arrow !h-9 !w-9"><ArrowRight class="size-4" /></span>
									</div>
								</a>
							</div>
							<div class="grid grid-cols-1 gap-4 p-3">
								{#each serviceGroups as { title, items } (title)}
									<div>
										<p class="mb-1.5 px-2 text-[11px] font-semibold tracking-[0.14em] text-zinc-500 uppercase">
											{title}
										</p>
										{#each items as s (s.href)}
											<a
												href={s.href}
												class="group flex items-center gap-3 rounded-xl px-2 py-1.5 text-sm text-zinc-200 transition hover:bg-white/6 hover:text-white"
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
					{:else}
						<div class="grid w-[380px] gap-1 p-2">
							{#each about as a (a.href)}
								<a
									href={a.href}
									class="rounded-[var(--ds-radius-inner)] px-4 py-3 transition hover:bg-white/6"
								>
									<span class="block text-sm font-semibold text-white">{a.name}</span>
									<span class="block text-sm text-zinc-400">{a.body}</span>
								</a>
							{/each}
						</div>
					{/if}
				</div>
			</div>
		{/if}

		<!-- Mobile panel -->
		{#if mobileOpen}
			<div
				transition:slide={{ duration: 260 }}
				class="ds-glass absolute top-full right-0 mt-3 w-[min(22rem,calc(100vw-1.5rem))] overflow-hidden rounded-[var(--ds-radius-card)] bg-[rgb(10_10_11/0.94)] lg:hidden"
			>
				<div class="max-h-[70vh] overflow-y-auto p-3">
					<div class="grid grid-cols-2 gap-2">
						<a
							href="/residential-solar"
							class="rounded-[var(--ds-radius-inner)] bg-white/5 p-3 font-heading text-lg text-white"
							>Residential</a
						>
						<a
							href="/commercial-solar"
							class="rounded-[var(--ds-radius-inner)] bg-white/5 p-3 font-heading text-lg text-white"
							>Commercial</a
						>
					</div>
					<div class="mt-3 grid">
						{#each [...maintenance, ...other] as s (s.href)}
							<a
								href={s.href}
								class="group flex items-center gap-3 rounded-xl px-2 py-2.5 text-[15px] text-zinc-200 active:bg-white/8"
							>
								<span class="ds-chip ds-chip-hover !h-8 !w-8 !rounded-[10px]"><s.icon class="size-4" /></span>
								{s.name}
							</a>
						{/each}
					</div>
					<div class="mt-2 grid border-t border-white/10 pt-2">
						{#each mobileLinks as l (l.href)}
							<a href={l.href} class="rounded-xl px-2 py-2.5 text-[15px] font-semibold text-white active:bg-white/8"
								>{l.name}</a
							>
						{/each}
					</div>
				</div>
				<div class="grid gap-2 border-t border-white/10 p-3">
					<a href="#quote" class="ds-btn ds-btn-gold w-full" onclick={() => (mobileOpen = false)}
						>Get a free quote <ArrowRight class="size-4" /></a
					>
					<a href="tel:1300457542" class="ds-btn ds-btn-ghost w-full"><Phone class="size-4" /> 1300 457 542</a>
				</div>
			</div>
		{/if}
	</nav>
</div>
