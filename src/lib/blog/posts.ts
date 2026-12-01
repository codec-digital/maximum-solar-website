// Blog archive helpers. Only each post's frontmatter is loaded (not the compiled
// mdsvex component), so the archive stays light.

export type PostSummary = {
	slug: string;
	title: string;
	description: string;
	publishedAt: string;
	image?: string;
	imageAlt?: string;
};

export const POSTS_PER_PAGE = 10;

const modules = import.meta.glob('/src/posts/*.md', {
	eager: true,
	import: 'metadata'
}) as Record<string, Omit<PostSummary, 'slug'>>;

/** All posts, newest first. */
export const allPosts: PostSummary[] = Object.entries(modules)
	.map(([path, metadata]) => ({ ...metadata, slug: path.split('/').pop()!.slice(0, -3) }))
	.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

export const totalPages = Math.max(1, Math.ceil(allPosts.length / POSTS_PER_PAGE));

/** Posts for a 1-based archive page. */
export function postsForPage(page: number) {
	const start = (page - 1) * POSTS_PER_PAGE;
	return allPosts.slice(start, start + POSTS_PER_PAGE);
}

export const pageHref = (page: number) => (page <= 1 ? '/blog' : `/blog/page/${page}`);
