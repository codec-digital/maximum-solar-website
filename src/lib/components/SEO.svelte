<script lang="ts">
	import { page } from '$app/stores';
	import { SITE_URL } from '$lib/site';
	import { ogImageFor } from '$lib/seo/og';

	// Define types for our props
	type SchemaType =
		| 'WebSite'
		| 'WebPage'
		| 'Article'
		| 'Product'
		| 'Organization'
		| 'Person'
		| 'LocalBusiness';

	// Component props with improved defaults
	export let title = 'Maximum Solar - Your Local Tasmanian Solar Company';
	export let description =
		'Tasmanian-owned solar experts offering high-quality installations in Hobart and beyond. Reduce bills and carbon footprint. Get a free quote for your home today.';
	// Accepted for backwards compatibility; search engines ignore meta keywords, so it isn't rendered.
	export let keywords = '';
	export let canonical = `${SITE_URL}${$page.url.pathname}`;
	export let siteName = 'Maximum Solar';
	// Per-page 1200x630 share image (falls back to the default); blog posts pass their own.
	export let imageURL = ogImageFor($page.url.pathname);
	export let imageAlt: string | null = null;
	export let logo = '/images/logo-512.png';
	export let author = 'Maximum Solar';
	// Article bylines are usually the company rather than an individual, so the
	// schema author entity type is configurable.
	export let authorType: 'Person' | 'Organization' = 'Person';
	export let type: SchemaType = 'WebSite';
	export let name = 'Maximum Solar';
	export let index = true;
	export let twitter = true;
	export let openGraph = true;
	export let schemaOrg = true;
	export let socials: string[] = [];
	export let publishedTime: string | null = null;
	export let modifiedTime: string | null = null;
	export let preconnect: string[] = [];
	export let articleType: string | null = null;
	// Falls back to `title`; pass separately when `title` carries site branding
	// that shouldn't appear in the schema headline.
	export let headline: string | null = null;
	export let faq: { question: string; answer: string }[] = [];
	// Breadcrumb trail for BreadcrumbList structured data. Built automatically from
	// the URL and page title when not supplied.
	export let breadcrumbs: { name: string; path: string }[] | null = null;
	void keywords;

	// Make image URLs absolute. Build from SITE_URL (not $page.url.origin) so
	// prerendered pages get the real domain rather than the sveltekit-prerender placeholder.
	const absoluteImageURL = imageURL.startsWith('http') ? imageURL : `${SITE_URL}${imageURL}`;
	const absoluteLogoURL = logo.startsWith('http') ? logo : `${SITE_URL}${logo}`;

	// Basic schema
	const baseSchema = {
		'@context': 'https://schema.org',
		'@type': type,
		name: name || siteName,
		url: canonical,
		image: absoluteImageURL,
		description: description
	};

	// Extended schema based on type
	let schemaData = { ...baseSchema };

	// Add specific fields based on schema type
	if (type === 'Article') {
		schemaData = {
			...schemaData,
			headline: headline || title,
			author: {
				'@type': authorType,
				name: author
			},
			publisher: {
				'@type': 'Organization',
				name: siteName,
				logo: {
					'@type': 'ImageObject',
					url: absoluteLogoURL,
					width: 512,
					height: 512
				}
			},
			datePublished: publishedTime,
			dateModified: modifiedTime || publishedTime,
			mainEntityOfPage: {
				'@type': 'WebPage',
				'@id': canonical
			},
			// Omitted rather than emitted as null when the page has no section.
			...(articleType ? { articleSection: articleType } : {})
		};
	} else if (type === 'WebSite' || type === 'WebPage') {
		schemaData = {
			...schemaData,
			publisher: {
				'@type': 'Organization',
				name: siteName,
				logo: {
					'@type': 'ImageObject',
					url: absoluteLogoURL,
					width: 512,
					height: 512
				}
			}
		};

		if (socials.length > 0) {
			schemaData.sameAs = socials;
		}
	} else if (type === 'Organization' || type === 'LocalBusiness') {
		schemaData = {
			...schemaData,
			logo: absoluteLogoURL
		};

		if (socials.length > 0) {
			schemaData.sameAs = socials;
		}
	}

	const jsonLdScript = `<script type="application/ld+json">${JSON.stringify(schemaData)}${'<'}/script>`;

	// FAQPage structured data — emitted as a separate JSON-LD block when faq items
	// are provided, so each Q&A maps to a Question entity per AEO/SEO requirements.
	const faqSchema = faq.length
		? {
				'@context': 'https://schema.org',
				'@type': 'FAQPage',
				mainEntity: faq.map((item) => ({
					'@type': 'Question',
					name: item.question,
					acceptedAnswer: {
						'@type': 'Answer',
						text: item.answer
					}
				}))
			}
		: null;
	// BreadcrumbList: Home > (Blog) > current page. Skipped on the homepage.
	const pathname = $page.url.pathname;
	const shortTitle = (headline || title).split(/ [|\-–] /)[0].trim();
	const trail =
		breadcrumbs ??
		(pathname === '/'
			? []
			: [
					{ name: 'Home', path: '/' },
					...(pathname.startsWith('/blog/') ? [{ name: 'Blog', path: '/blog' }] : []),
					{
						name: pathname.startsWith('/blog/page/') ? 'Blog' : shortTitle,
						path: pathname.startsWith('/blog/page/') ? '/blog' : pathname
					}
				].filter((c, i, all) => all.findIndex((d) => d.path === c.path) === i));
	const breadcrumbLdScript =
		trail.length > 1
			? `<script type="application/ld+json">${JSON.stringify({
					'@context': 'https://schema.org',
					'@type': 'BreadcrumbList',
					itemListElement: trail.map((c, i) => ({
						'@type': 'ListItem',
						position: i + 1,
						name: c.name,
						item: `${SITE_URL}${c.path === '/' ? '/' : c.path}`
					}))
				})}${'<'}/script>`
			: '';

	const faqLdScript = faqSchema
		? `<script type="application/ld+json">${JSON.stringify(faqSchema)}${'<'}/script>`
		: '';
</script>

<svelte:head>
	<!-- Basic Meta Tags -->
	<meta name="robots" content={index ? 'index, follow' : 'noindex'} />
	<title>{title || siteName}</title>
	<link rel="canonical" href={canonical} />

	{#if description}
		<meta name="description" content={description} />
	{/if}

	{#if author}
		<meta name="author" content={author} />
	{/if}

	<!-- Preconnect optimization -->
	{#each preconnect as domain}
		<link rel="preconnect" href={domain} crossorigin />
	{/each}

	<!-- Open Graph Meta Tags -->
	{#if openGraph}
		<meta property="og:site_name" content={siteName} />
		<meta property="og:url" content={canonical} />
		<meta property="og:type" content={type === 'Article' ? 'article' : 'website'} />
		<meta property="og:title" content={title || siteName} />

		{#if description}
			<meta property="og:description" content={description} />
		{/if}

		{#if absoluteImageURL}
			<meta property="og:image" content={absoluteImageURL} />
			{#if absoluteImageURL.includes('/images/og/')}
				<meta property="og:image:width" content="1200" />
				<meta property="og:image:height" content="630" />
			{/if}
			<meta property="og:image:alt" content={imageAlt || title || siteName} />
		{/if}

		{#if type === 'Article' && publishedTime}
			<meta property="article:published_time" content={publishedTime} />
			{#if modifiedTime}
				<meta property="article:modified_time" content={modifiedTime} />
			{/if}
			{#if articleType}
				<meta property="article:section" content={articleType} />
			{/if}
		{/if}
	{/if}

	<!-- Twitter Card Meta Tags -->
	{#if twitter}
		<meta name="twitter:card" content="summary_large_image" />
		<meta property="twitter:domain" content={SITE_URL.replace(/^https?:\/\//, '')} />
		<meta property="twitter:url" content={canonical} />
		<meta name="twitter:title" content={title || siteName} />

		{#if description}
			<meta name="twitter:description" content={description} />
		{/if}

		{#if absoluteImageURL}
			<meta name="twitter:image" content={absoluteImageURL} />
		{/if}
	{/if}

	<!-- Additional slot for custom meta tags -->
	<slot />

	<!-- Schema.org structured data -->
	{#if schemaOrg}
		{@html jsonLdScript}
	{/if}

	<!-- BreadcrumbList structured data -->
	{#if breadcrumbLdScript}
		{@html breadcrumbLdScript}
	{/if}

	<!-- FAQPage structured data -->
	{#if faqLdScript}
		{@html faqLdScript}
	{/if}
</svelte:head>
