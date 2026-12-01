// One-off generator for committed brand/SEO assets. Re-run after changing a
// source image:  node scripts/generate-brand-assets.mjs
//
// - static/images/og/<page>.jpg   1200x630 social share images (Open Graph / Twitter)
// - static/images/logo-512.png    logo for structured data
// - static/apple-touch-icon.png, static/icons/icon-{192,512}.png  home-screen icons
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const img = (p) => path.join('src/lib/assets/images', p);
const og = {
	default: 'static/videos/home/hero-loop-poster.jpg',
	home: 'static/videos/home/hero-loop-poster.jpg',
	'residential-solar': img('residential-solar-1.jpg'),
	'commercial-solar': img('commercial-solar.jpg'),
	'battery-storage': img('services/battery-storage.jpg'),
	'ev-charging-solar': img('services/ev-charging.jpg'),
	'farm-solar-tasmania': img('services/farm-solar.jpg'),
	'off-grid-solar-tasmania': img('services/off-grid-solar.jpg'),
	'solar-rebates-tasmania': img('why-solar.jpg'),
	'solar-maintenance': img('why-solar-2.jpg'),
	'solar-launceston': img('locations/launceston.jpg'),
	'solar-devonport': img('locations/devonport.jpg'),
	'solar-burnie': img('locations/burnie.jpg'),
	'solar-huon-valley': img('locations/huon-valley.jpg'),
	'solar-sorell-midlands': img('locations/sorell.jpg'),
	'solar-kingborough': img('locations/kingborough.jpg'),
	'maintenance-plans': img('why-solar-2.jpg'),
	'system-inspections': img('system-inspections.jpg'),
	'home-maintenance': img('site-maintenance.jpg'),
	careers: img('careers.jpg'),
	'the-process': img('the-process.jpg'),
	'financial-incentives': img('financial-incentives.jpg')
};

fs.mkdirSync('static/images/og', { recursive: true });
fs.mkdirSync('static/icons', { recursive: true });

for (const [name, src] of Object.entries(og)) {
	await sharp(src)
		.resize(1200, 630, { fit: 'cover', position: 'attention' })
		.jpeg({ quality: 80, mozjpeg: true })
		.toFile(`static/images/og/${name}.jpg`);
}

await sharp('static/images/logo-black.png').resize(512, 512).png({ compressionLevel: 9 }).toFile('static/images/logo-512.png');

// Icons: the favicon artwork on the brand ink background, so they don't render
// as a transparent square on iOS.
const icon = (size, out) =>
	sharp('static/favicon.png')
		.resize(Math.round(size * 0.82), Math.round(size * 0.82), { fit: 'contain', background: '#0a0a0b' })
		.extend({
			top: Math.round(size * 0.09),
			bottom: size - Math.round(size * 0.82) - Math.round(size * 0.09),
			left: Math.round(size * 0.09),
			right: size - Math.round(size * 0.82) - Math.round(size * 0.09),
			background: '#0a0a0b'
		})
		.flatten({ background: '#0a0a0b' })
		.png({ compressionLevel: 9 })
		.toFile(out);
await icon(180, 'static/apple-touch-icon.png');
await icon(192, 'static/icons/icon-192.png');
await icon(512, 'static/icons/icon-512.png');

console.log(`generated ${Object.keys(og).length} share images, logo and icons`);
