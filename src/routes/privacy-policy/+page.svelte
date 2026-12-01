<script lang="ts">
	import Seo from '$lib/components/SEO.svelte';
	import PageHero from '$lib/components/site/PageHero.svelte';
	import { Mail, MapPin, Phone } from '@lucide/svelte';

	const lastUpdated = '6 August 2026';

	const sections = [
		{ id: 'about-this-policy', title: 'About this policy' },
		{ id: 'information-we-collect', title: 'The information we collect' },
		{ id: 'how-we-collect', title: 'How we collect your information' },
		{ id: 'why-we-collect', title: 'Why we collect and use your information' },
		{ id: 'who-we-share-with', title: 'Who we share your information with' },
		{ id: 'overseas', title: 'Overseas disclosure' },
		{ id: 'cookies', title: 'Cookies and website analytics' },
		{ id: 'marketing', title: 'Direct marketing and opting out' },
		{ id: 'security', title: 'How we store and protect your information' },
		{ id: 'access-and-correction', title: 'Accessing and correcting your information' },
		{ id: 'complaints', title: 'Complaints' },
		{ id: 'other-websites', title: 'Links to other websites' },
		{ id: 'changes', title: 'Changes to this policy' },
		{ id: 'contact-us', title: 'Contact us' }
	];
</script>

<Seo
	title="Privacy Policy - Maximum Solar"
	description="How Maximum Solar collects, uses, stores and discloses your personal information, in line with the Privacy Act 1988 (Cth) and the Australian Privacy Principles."
	keywords="Maximum Solar privacy policy, privacy, personal information, Australian Privacy Principles, Privacy Act 1988"
	type="WebPage"
/>

<div class="ds overflow-x-clip">
<PageHero compact eyebrow="Last updated {lastUpdated}">
	{#snippet title()}Privacy <span class="ds-text-gold">Policy</span>{/snippet}
</PageHero>

<div class="px-2 pb-3 sm:px-3 sm:pb-4">
<section class="ds-light px-6 py-16 sm:px-10 lg:py-24">
<div class="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:gap-16">
	<!-- Contents -->
	<nav aria-label="Contents" class="lg:col-span-4">
		<div class="rounded-card bg-white p-6 shadow-[0_20px_40px_-30px_rgb(0_0_0/0.25)] lg:sticky lg:top-28">
			<p class="ds-eyebrow ds-eyebrow-dark">Contents</p>
			<ol class="mt-5 grid gap-1 text-sm">
				{#each sections as section, i (section.id)}
					<li>
						<a
							href="#{section.id}"
							class="flex gap-3 rounded-[10px] px-2 py-1.5 text-zinc-600 transition hover:bg-black/5 hover:text-ink-950"
						>
							<span class="w-5 shrink-0 text-right font-semibold text-gold-600">{i + 1}</span>
							{section.title}
						</a>
					</li>
				{/each}
			</ol>
		</div>
	</nav>

	<div class="ds-prose lg:col-span-8">
		<h2 id="about-this-policy" class="scroll-mt-32 !mt-0">
			1. About this policy
		</h2>
		<p>
			Maximum Solar (“we”, “us”, “our”) is a Tasmanian-owned solar company supplying, installing and
			maintaining solar, battery and EV charging systems for homes, farms and businesses. We respect
			your privacy and are committed to protecting the personal information you share with us.
		</p>
		<p>
			This policy explains what personal information we collect, why we collect it, how we use and
			store it, and who we may share it with. It applies to our website, our forms and calculators,
			and to the quotes, installations and services we provide.
		</p>
		<p>
			We handle personal information in accordance with the <em>Privacy Act 1988</em> (Cth) and the Australian
			Privacy Principles (APPs). By using our website or providing us with your details, you agree to
			your personal information being handled as described in this policy.
		</p>

		<h2 id="information-we-collect" class="scroll-mt-32">
			2. The information we collect
		</h2>
		<p>
			We only collect personal information that is reasonably necessary for our business. Depending
			on how you interact with us, this may include:
		</p>

		<h3>Contact and enquiry details</h3>
		<ul >
			<li>Your name, email address, phone number and postcode or suburb</li>
			<li>Your preferred method of contact and the content of your enquiry or message</li>
			<li>
				For business and builder enquiries, your company name and your position within that company
			</li>
		</ul>

		<h3>Quote, design and installation information</h3>
		<ul >
			<li>Your property address and details about your roof, switchboard and meter</li>
			<li>
				Photographs you send us of your roof, meter box or existing system, and copies of your
				electricity bills
			</li>
			<li>
				Your electricity retailer, NMI (National Meter Identifier), energy usage and tariff details
			</li>
			<li>
				Details of the system quoted, supplied, installed or serviced, including warranty, service
				and maintenance history
			</li>
			<li>Payment and billing details, and finance or payment plan information where applicable</li>
		</ul>

		<h3>Solar savings calculator</h3>
		<p>
			If you use our online calculator, we collect the answers you provide — such as your location,
			household or business energy usage, bill range, property and occupancy details, appliance and
			EV plans, and battery interest — along with your name, email address and phone number if you
			choose to receive your results or a follow-up quote.
		</p>

		<h3>Careers and recruitment</h3>
		<p>
			If you apply for a role with us, we collect your name, contact details, the areas of work you
			are interested in, and any information you include in your message, résumé or supporting
			documents.
		</p>

		<h3>Mailing list</h3>
		<p>
			If you subscribe to our updates, we collect your email address and a record of your
			subscription.
		</p>

		<h3>Website usage information</h3>
		<p>
			When you visit our website, we and our analytics providers may automatically collect technical
			information such as your IP address, browser and device type, operating system, referring
			website, the pages you view, and the dates and times of your visit. This information is used
			in aggregate to understand and improve how our website performs, and is generally not used to
			identify you personally.
		</p>

		<h3>Sensitive information</h3>
		<p>
			We do not seek out sensitive information (such as health information) as part of our ordinary
			business. If we ever need to collect it — for example, workplace health and safety information
			relevant to an installation or a job application — we will only do so with your consent and
			where it is reasonably necessary.
		</p>

		<h3>Dealing with us anonymously</h3>
		<p>
			You can browse our website and make general enquiries without identifying yourself. However,
			we usually cannot prepare a quote, apply for rebates or grid connection, or install and
			service a system without knowing who you are and where you are located.
		</p>

		<h2 id="how-we-collect" class="scroll-mt-32">
			3. How we collect your information
		</h2>
		<p>We collect personal information:</p>
		<ul >
			<li>
				Directly from you — through our website forms, calculator, phone calls, emails, SMS, social
				media messages, in-person consultations and site visits
			</li>
			<li>Automatically — through cookies and analytics when you use our website</li>
			<li>
				From third parties — such as referrals, builders or property owners arranging work on your
				behalf, your electricity retailer or distributor, finance providers, and publicly available
				sources
			</li>
		</ul>
		<p>
			Where we collect your information from someone else, we will take reasonable steps to let you
			know, unless it is impracticable or unnecessary to do so.
		</p>

		<h2 id="why-we-collect" class="scroll-mt-32">
			4. Why we collect and use your information
		</h2>
		<p>We use your personal information to:</p>
		<ul >
			<li>Respond to your enquiries and provide quotes, estimates and advice</li>
			<li>Design, supply, install, commission, service and repair your system</li>
			<li>
				Lodge and administer rebates, incentives and certificates (including small-scale technology
				certificates) and grid connection and metering applications on your behalf
			</li>
			<li>Arrange finance or payment plans where you have asked us to</li>
			<li>Process payments, issue invoices and manage our accounts</li>
			<li>Provide warranty support, maintenance plans, inspections and monitoring</li>
			<li>Meet our obligations under electrical safety, consumer, tax and other laws</li>
			<li>
				Send you updates, offers and industry news where you have asked us to, or would expect it
			</li>
			<li>Assess job applications and manage recruitment</li>
			<li>Improve our website, products, services and customer experience</li>
		</ul>
		<p>
			If we intend to use your information for a purpose other than the one it was collected for, we
			will only do so where that use is related to the original purpose and you would reasonably
			expect it, where you have consented, or where the law requires or permits it.
		</p>

		<h2 id="who-we-share-with" class="scroll-mt-32">
			5. Who we share your information with
		</h2>
		<p>
			We do not sell your personal information. We may disclose it to the following, only as needed
			to deliver our services or meet our obligations:
		</p>
		<ul >
			<li>
				Our employees, licensed electricians, accredited installers and subcontractors carrying out
				work at your property
			</li>
			<li>
				Electricity distributors and retailers (such as TasNetworks and your energy retailer) for
				grid connection, metering and feed-in arrangements
			</li>
			<li>
				The Clean Energy Regulator and certificate agents, for rebate, incentive and certificate
				claims
			</li>
			<li>
				Product manufacturers, suppliers and wholesalers, for warranty registration, warranty claims
				and parts
			</li>
			<li>Finance providers, where you have applied for finance or a payment plan through us</li>
			<li>
				Our service providers — including website hosting, email delivery, form handling, analytics,
				customer management, monitoring platforms, IT support, payment processing and accounting
			</li>
			<li>Our insurers, auditors, accountants and legal advisers</li>
			<li>
				Government agencies, regulators, courts and law enforcement, where required or authorised by
				law
			</li>
			<li>
				A purchaser or prospective purchaser, if our business or part of it is sold or transferred
			</li>
		</ul>
		<p>
			We require our service providers and contractors to protect your personal information and to
			use it only for the purpose we have engaged them for.
		</p>

		<h2 id="overseas" class="scroll-mt-32">
			6. Overseas disclosure
		</h2>
		<p>
			Some of the technology providers we rely on — including our website hosting, email delivery,
			form handling and analytics providers — store or process data on servers located outside
			Australia, most commonly in the United States. By providing your information to us, you
			consent to it being disclosed to and stored by these providers overseas.
		</p>
		<p>
			We take reasonable steps to ensure these providers handle your information in a way consistent
			with the Australian Privacy Principles, but we may not be able to control or guarantee how
			information is handled once it is outside Australia.
		</p>

		<h2 id="cookies" class="scroll-mt-32">
			7. Cookies and website analytics
		</h2>
		<p>
			Our website uses cookies and similar technologies — small files stored on your device — to
			keep the site working properly, remember your preferences and understand how the site is used.
		</p>
		<p>
			We use a product analytics service to measure things like page views, referral sources and how
			visitors move through the site. Our site also loads fonts and map tiles from third-party
			providers, which means those providers may receive your IP address when a page loads.
		</p>
		<p>
			You can set your browser to refuse or delete cookies, or to notify you when one is set. Some
			parts of our website may not work as intended if you do. Most browsers also offer a “Do Not
			Track” setting and private browsing mode.
		</p>

		<h2 id="marketing" class="scroll-mt-32">
			8. Direct marketing and opting out
		</h2>
		<p>
			We may send you information about our products, services, offers and industry news by email,
			SMS, phone or post where you have asked us to, or where you are a customer and would
			reasonably expect to hear from us. We will always identify ourselves and give you a way to opt
			out.
		</p>
		<p>
			You can opt out at any time by using the unsubscribe link in any marketing email, replying to
			ask us to stop, or contacting us using the details below. We will action your request
			promptly. We may still need to contact you about a job, quote, warranty or service matter that
			is already underway.
		</p>

		<h2 id="security" class="scroll-mt-32">
			9. How we store and protect your information
		</h2>
		<p>
			We hold personal information in secure electronic systems and, where relevant, in physical
			files. We take reasonable steps to protect it from misuse, interference, loss, and
			unauthorised access, modification or disclosure — including access controls, secure hosting,
			encrypted connections on our website, and limiting access to staff who need it to do their
			job.
		</p>
		<p>
			No method of transmitting or storing information is completely secure. While we work hard to
			protect your information, we cannot guarantee absolute security, and any information you send
			us over the internet is sent at your own risk.
		</p>
		<p>
			We keep personal information only for as long as we need it for the purposes described in this
			policy, or for as long as the law requires — for example, electrical safety, warranty, tax and
			consumer records. When it is no longer needed, we take reasonable steps to destroy it or
			de-identify it.
		</p>
		<p>
			If a data breach occurs that is likely to result in serious harm, we will respond in line with
			the Notifiable Data Breaches scheme and notify affected individuals and the Office of the
			Australian Information Commissioner where required.
		</p>

		<h2 id="access-and-correction" class="scroll-mt-32">
			10. Accessing and correcting your information
		</h2>
		<p>
			You can ask us for a copy of the personal information we hold about you, and ask us to correct
			it if it is inaccurate, out of date, incomplete, irrelevant or misleading. Just contact us
			using the details below.
		</p>
		<p>
			We may need to verify your identity before we act on your request. We will respond within a
			reasonable time and, in most cases, provide access free of charge — though we may charge a
			reasonable fee for retrieving or copying large amounts of information. If we refuse access or
			a correction, we will explain why in writing and how you can complain about that decision.
		</p>

		<h2 id="complaints" class="scroll-mt-32">
			11. Complaints
		</h2>
		<p>
			If you believe we have mishandled your personal information or breached the Australian Privacy
			Principles, please contact us first using the details below and set out your concern. We will
			acknowledge your complaint, investigate it, and aim to respond within 30 days.
		</p>
		<p>
			If you are not satisfied with our response, you can refer your complaint to the Office of the
			Australian Information Commissioner (OAIC):
		</p>
		<ul >
			<li>
				Website: <a
					href="https://www.oaic.gov.au"
					target="_blank"
					rel="noopener noreferrer"
					class="underline underline-offset-2 hover:text-gold-400">www.oaic.gov.au</a
				>
			</li>
			<li>
				Phone: <a href="tel:1300363992"
					>1300 363 992</a
				>
			</li>
			<li>Post: GPO Box 5218, Sydney NSW 2001</li>
		</ul>

		<h2 id="other-websites" class="scroll-mt-32">
			12. Links to other websites
		</h2>
		<p>
			Our website may link to other websites — manufacturers, government programs, social media and
			mapping services. We are not responsible for the privacy practices or content of those sites.
			We encourage you to read the privacy policy of any website you visit through a link from ours.
		</p>

		<h2 id="changes" class="scroll-mt-32">
			13. Changes to this policy
		</h2>
		<p>
			We may update this policy from time to time to reflect changes in our business, technology or
			the law. The current version will always be available on this page, with the date it was last
			updated shown at the top. Any changes take effect once published.
		</p>

		<h2 id="contact-us" class="scroll-mt-32">
			14. Contact us
		</h2>
		<p>
			If you have a question about this policy, want to access or correct your information, opt out
			of marketing, or make a privacy complaint, get in touch:
		</p>

		<!-- Contact card (inside the reading column) -->
		<div class="not-prose !mt-10 rounded-card bg-ink-950 p-6 text-white sm:p-10">
			<p class="font-heading ds-text-gold text-3xl">Maximum Solar</p>
			<div class="mt-6 grid gap-3 text-base text-zinc-300">
				<a href="mailto:info@maximumsolar.com.au" class="flex items-center gap-3 transition hover:text-white"
					><Mail class="size-4 text-gold-400" /> Email: info@maximumsolar.com.au</a
				>
				<a href="tel:1300457542" class="flex items-center gap-3 transition hover:text-white"
					><Phone class="size-4 text-gold-400" /> Phone: 1300 457 542</a
				>
				<p class="flex items-start gap-3">
					<MapPin class="mt-1 size-4 shrink-0 text-gold-400" />
					<span>Post: Warehouse 3, Lot 4/21 South Arm Hwy,<br />Mornington TAS 7018</span>
				</p>
			</div>
			<a href="/contact" class="ds-btn ds-btn-gold mt-8">Contact us</a>
		</div>
	</div>
</div>
</section>
</div>
</div>
