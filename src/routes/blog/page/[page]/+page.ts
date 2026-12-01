import { error, redirect } from '@sveltejs/kit';
import { postsForPage, totalPages } from '$lib/blog/posts';
import type { EntryGenerator, PageLoad } from './$types';

// Prerender every archive page after the first (page 1 lives at /blog).
export const entries: EntryGenerator = () =>
	Array.from({ length: Math.max(0, totalPages - 1) }, (_, i) => ({ page: String(i + 2) }));

export const load: PageLoad = ({ params }) => {
	const page = Number(params.page);
	if (page === 1) redirect(308, '/blog');
	if (!Number.isInteger(page) || page < 1 || page > totalPages) error(404, 'Not found');
	return { posts: postsForPage(page), page, totalPages };
};
