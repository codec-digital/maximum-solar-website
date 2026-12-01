import { SITE_URL } from '$lib/site';

/**
 * Site-wide Organization + LocalBusiness structured data (rendered once in the
 * root layout). Each office is a LocalBusiness "department" of the company so
 * both locations can surface in local results.
 */
const sameAs = [
	'https://www.facebook.com/maximumsolaraus/',
	'https://www.instagram.com/maximumsolaraustralia',
	'https://au.linkedin.com/company/maximum-solar-australia'
];

const logo = {
	'@type': 'ImageObject',
	url: `${SITE_URL}/images/logo-512.png`,
	width: 512,
	height: 512
};

const office = (
	id: string,
	name: string,
	address: Record<string, string>,
	geo: [number, number],
	areaServed: string[]
) => ({
	'@type': 'HomeAndConstructionBusiness',
	'@id': `${SITE_URL}/#${id}`,
	name,
	url: `${SITE_URL}/`,
	image: `${SITE_URL}/images/og/default.jpg`,
	logo,
	telephone: '+61 1300 457 542',
	email: 'info@maximumsolar.com.au',
	priceRange: '$$',
	address: { '@type': 'PostalAddress', addressCountry: 'AU', ...address },
	geo: { '@type': 'GeoCoordinates', latitude: geo[0], longitude: geo[1] },
	areaServed: areaServed.map((name) => ({ '@type': 'State', name })),
	parentOrganization: { '@id': `${SITE_URL}/#organization` },
	sameAs
});

export const organizationSchema = {
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'Organization',
			'@id': `${SITE_URL}/#organization`,
			name: 'Maximum Solar',
			url: `${SITE_URL}/`,
			logo,
			email: 'info@maximumsolar.com.au',
			telephone: '+61 1300 457 542',
			description:
				'Tasmanian-owned solar company supplying, installing and maintaining solar, battery and EV charging systems for homes and businesses.',
			sameAs,
			contactPoint: {
				'@type': 'ContactPoint',
				telephone: '+61 1300 457 542',
				contactType: 'customer service',
				areaServed: 'AU',
				availableLanguage: 'English'
			},
			department: [{ '@id': `${SITE_URL}/#hobart` }, { '@id': `${SITE_URL}/#melbourne` }]
		},
		office(
			'hobart',
			'Maximum Solar Hobart',
			{
				streetAddress: 'Warehouse 3, Lot 4/21 South Arm Hwy',
				addressLocality: 'Mornington',
				addressRegion: 'TAS',
				postalCode: '7018'
			},
			[-42.8596256, 147.3927031],
			['Tasmania']
		),
		office(
			'melbourne',
			'Maximum Solar Melbourne',
			{
				streetAddress: '4 Expo Court',
				addressLocality: 'Mount Waverley',
				addressRegion: 'VIC',
				postalCode: '3149'
			},
			[-37.893802, 145.128766],
			['Victoria']
		)
	]
};

export const organizationJsonLd = `<script type="application/ld+json">${JSON.stringify(
	organizationSchema
)}${'<'}/script>`;
