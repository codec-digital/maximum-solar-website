<script lang="ts">
	import BlogArchive from '$lib/components/site/BlogArchive.svelte';

	let { data } = $props();
</script>

<BlogArchive posts={data.posts} page={data.page} totalPages={data.totalPages} />
