<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import PageHero from './PageHero.svelte';
	import QuoteBand from './QuoteBand.svelte';
	import { reveal, stagger } from '$lib/design-system/reveal';
	import { ArrowLeft, ArrowRight } from '@lucide/svelte';
	import { pageHref, type PostSummary } from '$lib/blog/posts';
	import { blogImage } from '$lib/blog/images';

	/** Paginated blog archive (page 1 at /blog, then /blog/page/N). */
	let { posts, page, totalPages }: { posts: PostSummary[]; page: number; totalPages: number } =
		$props();

	const description =
		"Stay up to date with the latest news and updates from Maximum Solar. We're Tasmania's leading solar power provider, and we're here to help you save money and reduce your carbon footprint.";
	const title = $derived(page > 1 ? `Maximum Solar | Blog - Page ${page}` : 'Maximum Solar | Blog');

	const formatDate = (d: string) =>
		new Date(d).toLocaleDateString('en-AU', { year: 'numeric', month: 'long', day: 'numeric' });

	// First post on each page leads as a wide feature card; the rest follow in a grid.
	const featured = $derived(posts[0]);
	const rest = $derived(posts.slice(1));
	const pages = $derived(Array.from({ length: totalPages }, (_, i) => i + 1));
</script>

<SEO
	type="WebPage"
	{title}
	description={page > 1 ? `Page ${page} of ${totalPages} of the Maximum Solar blog. ${description}` : description}
/>

<div class="ds overflow-x-clip">
	<PageHero compact eyebrow="Articles" lead={description}>
		{#snippet title()}Maximum Solar <span class="ds-text-gold">Blog</span>{/snippet}
	</PageHero>

	<section id="about" class="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
		{#if featured}
			<a
				href="/blog/{featured.slug}"
				class="group ds-card ds-card-hover grid overflow-hidden lg:grid-cols-2"
				use:reveal
			>
				<div class="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-96">
					<img
						src={blogImage(featured.image).src}
						srcset={blogImage(featured.image).srcset}
						sizes="(min-width: 1024px) 640px, 100vw"
						alt={featured.imageAlt}
						width="1600"
						height="1000"
						fetchpriority="high"
						class="ds-zoom absolute inset-0 h-full w-full object-cover"
					/>
				</div>
				<div class="flex flex-col justify-center p-6 sm:p-10">
					<p class="ds-eyebrow">
						{page === 1 ? 'Latest · ' : ''}{formatDate(featured.publishedAt)}
					</p>
					<h2 class="ds-h2 mt-5 text-white">{featured.title}</h2>
					<p class="mt-4 line-clamp-3 text-zinc-400">{featured.description}</p>
					<span class="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-gold-300">
						Read article <ArrowRight class="size-4 transition-transform group-hover:translate-x-1" />
					</span>
				</div>
			</a>
		{/if}

		<div class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
			{#each rest as post, i (post.slug)}
				<a
					href="/blog/{post.slug}"
					class="group ds-card ds-card-hover flex flex-col overflow-hidden"
					use:reveal={stagger(i % 3)}
				>
					<div class="relative aspect-[16/10] overflow-hidden">
						<img
							src={blogImage(post.image).src}
							srcset={blogImage(post.image).srcset}
							sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
							alt={post.imageAlt}
							width="800"
							height="500"
							loading="lazy"
							decoding="async"
							class="ds-zoom absolute inset-0 h-full w-full object-cover"
						/>
					</div>
					<div class="flex flex-1 flex-col p-6">
						<time datetime={post.publishedAt} class="text-xs font-semibold text-zinc-500">
							{formatDate(post.publishedAt)}
						</time>
						<h3 class="ds-h3 mt-3 text-white transition-colors group-hover:text-gold-300">
							{post.title}
						</h3>
						<p class="mt-3 line-clamp-3 flex-1 text-sm leading-6 text-zinc-400">
							{post.description}
						</p>
					</div>
				</a>
			{/each}
		</div>

		{#if totalPages > 1}
			<nav
				aria-label="Blog pages"
				class="mt-14 flex flex-wrap items-center justify-center gap-2"
			>
				{#if page > 1}
					<a href={pageHref(page - 1)} class="ds-btn ds-btn-ghost" rel="prev"
						><ArrowLeft class="size-4" /> Newer</a
					>
				{/if}
				{#each pages as n (n)}
					{#if n === page}
						<span
							aria-current="page"
							class="ds-btn ds-btn-gold ds-btn-icon !size-12 !w-12">{n}</span
						>
					{:else}
						<a href={pageHref(n)} class="ds-btn ds-btn-ghost ds-btn-icon !size-12 !w-12"
							><span class="sr-only">Page </span>{n}</a
						>
					{/if}
				{/each}
				{#if page < totalPages}
					<a href={pageHref(page + 1)} class="ds-btn ds-btn-ghost" rel="next"
						>Older <ArrowRight class="size-4" /></a
					>
				{/if}
			</nav>
		{/if}
	</section>

	<QuoteBand />
</div>
