import { postsForPage, totalPages } from '$lib/blog/posts';

export const load = () => ({ posts: postsForPage(1), page: 1, totalPages });
