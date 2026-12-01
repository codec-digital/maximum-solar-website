// Builds static/sitemap.xml before each build (see "prebuild" in package.json).
//
// - Pages: the homepage plus every top-level route folder with a +page.svelte.
//   Route groups like (lab) and internal folders like api/ are skipped.
// - Posts: every Markdown post that isn't marked `draft: true`.
// - lastmod: posts use their frontmatter updatedAt/publishedAt; pages use the
//   date of the last git commit touching the route (omitted if git history
//   isn't available), so dates only change when the content actually does.
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { SITE_URL } from './site.js';

const root = process.cwd();
const pagesDir = path.resolve(root, 'src/routes');
const postsDir = path.resolve(root, 'src/posts');

function gitDate(target) {
	try {
		const out = execSync(`git log -1 --format=%cI -- "${target}"`, {
			cwd: root,
			stdio: ['ignore', 'pipe', 'ignore']
		})
			.toString()
			.trim();
		return out || null;
	} catch {
		return null;
	}
}

function getPages() {
	const pages = [{ loc: `${SITE_URL}/`, lastmod: gitDate('src/routes/+page.svelte') }];
	for (const entry of fs.readdirSync(pagesDir, { withFileTypes: true })) {
		if (!entry.isDirectory()) continue;
		if (entry.name.startsWith('(') || entry.name === 'api') continue;
		const pageFile = path.join(pagesDir, entry.name, '+page.svelte');
		if (!fs.existsSync(pageFile)) continue;
		pages.push({
			loc: `${SITE_URL}/${entry.name}`,
			lastmod: gitDate(path.join('src/routes', entry.name))
		});
	}
	return pages;
}

function frontmatterValue(source, key) {
	const match = source.match(new RegExp(`^${key}:\\s*"?([^"\\n]*)"?\\s*$`, 'm'));
	return match ? match[1].trim() : '';
}

function getPosts() {
	const posts = [];
	for (const file of fs.readdirSync(postsDir)) {
		if (path.extname(file) !== '.md') continue;
		const source = fs.readFileSync(path.join(postsDir, file), 'utf8');
		if (frontmatterValue(source, 'draft') === 'true') continue;
		const date =
			frontmatterValue(source, 'updatedAt') || frontmatterValue(source, 'publishedAt') || null;
		posts.push({
			loc: `${SITE_URL}/blog/${file.replace(/\.md$/, '')}`,
			lastmod: date ? new Date(date).toISOString() : null
		});
	}
	return posts;
}

function generateSitemap() {
	const urls = [...getPages(), ...getPosts()];
	const body = urls
		.map(
			({ loc, lastmod }) =>
				`  <url>\n    <loc>${loc}</loc>\n${lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : ''}  </url>`
		)
		.join('\n');

	const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;
	fs.writeFileSync(path.resolve(root, 'static/sitemap.xml'), sitemap);
	console.log(`sitemap: ${urls.length} URLs`);
}

generateSitemap();
