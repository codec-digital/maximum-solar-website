// Generates web-sized versions of every image a blog post references
// (frontmatter `image` and Markdown body images) into static/images/blog/opt/:
//   <name>-800.webp, <name>-1600.webp   responsive display sizes
//   <name>-og.jpg                       1200x630 social share image
// Runs before every build ("prebuild") and skips files that are already up to date.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const postsDir = 'src/posts';
const srcDir = 'static/images/blog';
const outDir = path.join(srcDir, 'opt');
fs.mkdirSync(outDir, { recursive: true });

const refs = new Set();
for (const file of fs.readdirSync(postsDir).filter((f) => f.endsWith('.md'))) {
	const text = fs.readFileSync(path.join(postsDir, file), 'utf8');
	for (const m of text.matchAll(/\/images\/blog\/([^"')\s]+\.(?:jpe?g|png|webp))/gi)) refs.add(m[1]);
}

const fresh = (out, src) => fs.existsSync(out) && fs.statSync(out).mtimeMs >= fs.statSync(src).mtimeMs;
let made = 0;
for (const name of refs) {
	const src = path.join(srcDir, name);
	if (!fs.existsSync(src)) {
		console.warn(`blog image missing: ${src}`);
		continue;
	}
	const base = name.replace(/\.[^.]+$/, '');
	const jobs = [
		[`${base}-800.webp`, (s) => s.resize({ width: 800, withoutEnlargement: true }).webp({ quality: 74 })],
		[`${base}-1600.webp`, (s) => s.resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 72 })],
		[`${base}-og.jpg`, (s) => s.resize(1200, 630, { fit: 'cover', position: 'attention' }).jpeg({ quality: 80, mozjpeg: true })]
	];
	for (const [outName, transform] of jobs) {
		const out = path.join(outDir, outName);
		if (fresh(out, src)) continue;
		await transform(sharp(src).rotate()).toFile(out);
		made++;
	}
}
console.log(`blog images: ${refs.size} referenced, ${made} files written`);
