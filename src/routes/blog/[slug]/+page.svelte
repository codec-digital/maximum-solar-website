<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import QuoteBand from '$lib/components/site/QuoteBand.svelte';
	import { reveal, REVEAL } from '$lib/design-system/reveal';
	import { ArrowLeft } from '@lucide/svelte';
	import { blogImage } from '$lib/blog/images';

	let { data } = $props();

	const seo = $derived({
		// Posts may supply their own meta title in frontmatter; otherwise fall back
		// to the site-wide pattern.
		title: data.post.metaTitle ?? `Maximum Solar | ${data.post.title}`,
		description: data.post.description
	});

	const image = $derived(blogImage(data.post.image));

	const published = $derived(
		new Date(data.post.publishedAt).toLocaleDateString('en-AU', {
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		})
	);
</script>

<SEO
	title={seo.title}
	description={seo.description}
	type="Article"
	headline={data.post.title}
	name={data.post.title}
	author={data.post.author}
	authorType="Organization"
	imageURL={image.og}
	imageAlt={data.post.imageAlt}
	publishedTime={data.post.publishedAt}
	modifiedTime={data.post.updatedAt ?? null}
/>

<div class="ds overflow-x-clip">
	<!-- Article header -->
	<header class="relative isolate">
		<div class="ds-dots pointer-events-none absolute inset-0 -z-10 opacity-60"></div>
		<div class="mx-auto max-w-5xl px-6 pt-40 pb-14 sm:pt-44 lg:px-10">
			<a
				href="/blog"
				class="inline-flex items-center gap-2 text-sm font-semibold text-zinc-400 transition hover:text-white"
				><ArrowLeft class="size-4" /> All articles</a
			>
			<div class="mt-10" use:reveal><p class="ds-eyebrow">{published}</p></div>
			<h1 class="ds-h1 mt-6 text-white" use:reveal={REVEAL.lede}>{data.post.title}</h1>
			<p class="ds-lead mt-6 max-w-3xl text-zinc-300" use:reveal={REVEAL.lede * 2}>
				{data.post.description}
			</p>
			<p class="mt-6 text-sm text-zinc-500" use:reveal={REVEAL.lede * 2}>By {data.post.author}</p>
		</div>
	</header>

	{#if data.post.image}
		<div class="relative z-10 mx-auto -mb-24 max-w-5xl px-6 lg:px-10" use:reveal={REVEAL.lede * 3}>
			<div class="aspect-video overflow-hidden rounded-panel bg-ink-850 shadow-[0_40px_80px_-40px_rgb(0_0_0/0.8)]">
				<img
					src={image.src}
					srcset={image.srcset}
					sizes="(min-width: 1024px) 960px, 100vw"
					alt={data.post.imageAlt}
					width="1600"
					height="900"
					fetchpriority="high"
					class="h-full w-full object-cover"
				/>
			</div>
		</div>
	{/if}

	<!-- Article body on the light reading panel -->
	<div class="px-2 sm:px-3">
		<article class="ds-light px-6 pb-20 sm:px-10 sm:pb-28 {data.post.image ? 'pt-36' : 'pt-20'}">
			<div class="ds-prose mx-auto">
				<data.post.content />
			</div>
			<div class="mx-auto mt-16 max-w-[46rem] border-t border-black/10 pt-8">
				<a href="/blog" class="ds-btn ds-btn-ink"><ArrowLeft class="size-4" /> All articles</a>
			</div>
		</article>
	</div>

	<QuoteBand />
</div>
