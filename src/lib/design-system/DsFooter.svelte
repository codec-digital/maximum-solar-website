<script lang="ts">
	import { ArrowRight, Facebook, Instagram, Linkedin, Mail, Phone } from '@lucide/svelte';

	const columns = [
		{
			title: 'Services',
			links: [
				['Residential Solar', '/residential-solar'],
				['Commercial Solar', '/commercial-solar'],
				['Battery Storage', '/battery-storage'],
				['EV Charging', '/ev-charging-solar'],
				['Maintenance Plans', '/maintenance-plans']
			]
		},
		{
			title: 'Company',
			links: [
				['The Process', '/the-process'],
				['Financial Incentives', '/financial-incentives'],
				['Careers', '/careers'],
				['Articles', '/blog'],
				['FAQ', '/faq']
			]
		}
	];
	const socials = [
		{ label: 'Facebook', href: 'https://www.facebook.com/maximumsolaraus/', icon: Facebook },
		{ label: 'Instagram', href: 'https://www.instagram.com/maximumsolaraustralia', icon: Instagram },
		{
			label: 'LinkedIn',
			href: 'https://au.linkedin.com/company/maximum-solar-australia',
			icon: Linkedin
		}
	];
	const year = new Date().getFullYear();
</script>

<footer class="px-2 pb-2 sm:px-3 sm:pb-3">
	<div
		class="relative overflow-hidden rounded-[var(--ds-radius-panel)] bg-[var(--ds-ink-900)] shadow-[inset_0_1px_0_rgb(255_255_255/0.06),0_0_0_1px_rgb(255_255_255/0.06)]"
	>
		<div class="ds-glow -top-40 left-1/2 h-72 w-[40rem] -translate-x-1/2 opacity-40"></div>

		<div class="relative mx-auto grid max-w-7xl gap-12 px-6 pt-16 pb-10 lg:grid-cols-12 lg:px-10">
			<div class="lg:col-span-4">
				<enhanced:img
					src="/src/lib/assets/images/logo-transparent.png"
					alt="Maximum Solar"
					class="h-24 w-auto"
				/>
				<p class="mt-6 max-w-sm text-zinc-400">
					100% Tasmanian owned and operated, with offices in Hobart and Launceston.
				</p>
				<div class="mt-6 grid gap-2 text-sm">
					<a href="tel:1300457542" class="inline-flex items-center gap-2 text-white hover:text-[var(--ds-gold-300)]"
						><Phone class="size-4 text-[var(--ds-gold-400)]" /> 1300 457 542</a
					>
					<a
						href="mailto:info@maximumsolar.com.au"
						class="inline-flex items-center gap-2 text-white hover:text-[var(--ds-gold-300)]"
						><Mail class="size-4 text-[var(--ds-gold-400)]" /> info@maximumsolar.com.au</a
					>
				</div>
			</div>

			{#each columns as col (col.title)}
				<div class="lg:col-span-2">
					<p class="text-xs font-semibold tracking-[0.14em] text-zinc-500 uppercase">{col.title}</p>
					<ul class="mt-4 grid gap-2.5">
						{#each col.links as [label, href] (href)}
							<li>
								<a {href} class="text-sm text-zinc-300 transition hover:text-white">{label}</a>
							</li>
						{/each}
					</ul>
				</div>
			{/each}

			<div class="lg:col-span-4">
				<p class="font-heading text-3xl text-white">Stay <span class="ds-text-gold">updated</span></p>
				<p class="mt-2 text-sm text-zinc-400">
					Solar news, rebates and tips for Tasmanian homes and businesses.
				</p>
				<!-- Demo only: not wired to the mailing list -->
				<form class="relative mt-5" onsubmit={(e) => e.preventDefault()}>
					<label for="ds-footer-email" class="sr-only">Email address</label>
					<input
						id="ds-footer-email"
						type="email"
						placeholder="you@example.com"
						class="ds-input !h-14 !pr-36"
					/>
					<button type="submit" class="ds-btn ds-btn-gold ds-btn-sm absolute top-2 right-2">
						Subscribe <ArrowRight class="size-4" />
					</button>
				</form>
			</div>
		</div>

		<div
			class="relative mx-auto flex max-w-7xl flex-col-reverse items-center justify-between gap-4 border-t border-white/8 px-6 py-6 sm:flex-row lg:px-10"
		>
			<p class="text-sm text-zinc-500">© {year} Maximum Solar. All rights reserved.</p>
			<div class="flex items-center gap-2">
				{#each socials as s (s.label)}
					<a
						href={s.href}
						target="_blank"
						rel="noopener"
						aria-label={s.label}
						class="grid size-10 place-items-center rounded-full bg-white/6 text-zinc-300 transition hover:bg-white/10 hover:text-white hover:shadow-[0_0_24px_-6px_rgb(255_198_64/0.4)]"
					>
						<s.icon class="size-4" />
					</a>
				{/each}
			</div>
		</div>
	</div>
</footer>
