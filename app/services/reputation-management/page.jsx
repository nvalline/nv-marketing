import Script from 'next/script';

// Components
import CtaSection from '../../components/misc/CtaSection';
import LeftLines from '../../components/misc/LeftLines';
import RightLines from '../../components/misc/RightLines';
import ServiceDeliverables from '../../components/services/ServiceDeliverables';
import ServiceFAQ from '../../components/services/ServiceFAQ';
import ServicePageHero from '../../components/services/ServicePageHero';
import ServiceProcess from '../../components/services/ServiceProcess';
import ServiceTestimonialBlock from '../../components/services/ServiceTestimonialBlock';

const serviceSchema = {
	'@context': 'https://schema.org',
	'@type': 'Service',
	name: 'Reputation Management',
	description:
		'Automated review generation and reputation management for small businesses in the Intermountain region. Collect more 5-star Google reviews, build trust, and rank higher in local search.',
	provider: {
		'@type': 'Organization',
		name: 'NV Marketing',
		url: 'https://nv-marketing.com'
	},
	areaServed: {
		'@type': 'AdministrativeArea',
		name: 'Intermountain Region, US'
	},
	url: 'https://nv-marketing.com/services/reputation-management'
};

export const metadata = {
	title:
		'Reputation Management for Small Businesses in the Intermountain Region',
	description:
		'NV Marketing helps small businesses in Utah, Idaho, and the broader Intermountain region get more 5-star Google reviews on autopilot, build trust, and climb the local rankings.',
	alternates: {
		canonical: '/services/reputation-management'
	}
};

const deliverables = [
	'Automated review invites sent by SMS or email when you complete a service',
	'One-tap review links, no logins or extra steps for your customers',
	'A steady flow of fresh Google reviews, month after month',
	'Stronger Google Maps and Local Pack visibility',
	'Hands-free setup with no staff training or manual outreach',
	'Ongoing monitoring of your online reputation'
];

const steps = [
	{
		number: '01',
		title: 'Smart Invite',
		description:
			'Right after a service is completed, the system sends a personalized review invite by text or email. Nobody on your team has to remember to ask.'
	},
	{
		number: '02',
		title: 'One-Tap Review',
		description:
			'Customers skip the logins and the hunting. One tap takes them straight to your Google review form, so leaving 5 stars takes seconds.'
	},
	{
		number: '03',
		title: 'Your Rating Climbs',
		description:
			'Fresh reviews arrive week after week. Your rating and review count grow, your local search ranking follows, and more searchers become customers.'
	}
];

const faqs = [
	{
		question: 'Why do online reviews matter so much?',
		answer:
			'Most customers read reviews before choosing a local business. A high rating and a steady stream of recent reviews build trust before anyone picks up the phone, and a stale or neglected profile sends them to a competitor.'
	},
	{
		question: 'Do reviews help my Google ranking?',
		answer:
			'Yes. How often you receive reviews, and how recent they are, is a key signal for Google Maps and the Local Pack. Consistent review velocity helps you show up above nearby competitors.'
	},
	{
		question: 'How much work is required on my end?',
		answer:
			'Almost none. Once setup is complete, review invites go out automatically after each service. There is no manual outreach and no staff training required.'
	}
];

export default async function ReputationManagementPage() {
	return (
		<main>
			<Script
				id='reputation-management-schema'
				type='application/ld+json'
				dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
			/>
			<div className='container'>
				<ServicePageHero
					heading='Reputation Management for Intermountain Region Small Businesses'
					subheading={
						<>
							Your customers check your reviews before they call.{' '}
							<span>Make sure they like what they see.</span> NV Marketing turns
							everyday customer visits into a steady flow of 5-star Google
							reviews, on autopilot, so you earn trust, climb the local
							rankings, and win more business.
						</>
					}
				/>
				<div className='leftAccentLines'>
					<LeftLines />
				</div>
				<ServiceDeliverables heading="What's Included" items={deliverables} />
				<div className='rightAccentBlock'>
					<div className='rightAccentLines'>
						<RightLines />
					</div>
				</div>
				<ServiceProcess heading='How It Works' steps={steps} />
				<div className='leftAccentLines'>
					<LeftLines />
				</div>
				<ServiceTestimonialBlock heading='What Our Partners Say' />
				<div className='rightAccentBlock'>
					<div className='rightAccentLines'>
						<RightLines />
					</div>
				</div>
				<ServiceFAQ heading='Frequently Asked Questions' items={faqs} />
				<div className='leftAccentLines'>
					<LeftLines />
				</div>
				<CtaSection />
			</div>
		</main>
	);
}
