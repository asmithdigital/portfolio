// RAA Quote to Buy case study. All words and images for /case-study/raa-quote-to-buy/ live here.
// See ./types.ts (CaseStudySection) for what each field does.
//
// Source of truth: case-study-web-copy-v7.md and RAA-QTB-case-study-v9.pptx.
// One section per slide, in deck order, with the words exactly as written there.
// Images follow the deck's reading order on each slide.
// Confidentiality: never add the unblurred journey explorer, Miro board screenshots,
// or any drop-off, match rate, win rate or roadmap figures to this page.
import type { CaseStudyData } from './types';
import teamAtWorkshopWall from '../../assets/images/qtb-sprint-IMG_0314.jpg';
import sprintTeam from '../../assets/case-study/raa-quote-to-buy/ideation-gallery-walk.jpg';
import quoteScreen from '../../assets/case-study/raa-quote-to-buy/car-insurance-quote-journey.png';
import evidenceWall from '../../assets/case-study/raa-quote-to-buy/evidence-wall-illustration.png';
import personaQuinn from '../../assets/case-study/raa-quote-to-buy/persona-quick-quote-quinn.png';
import personaDonald from '../../assets/case-study/raa-quote-to-buy/persona-detailed-donald.png';
import insightCards from '../../assets/case-study/raa-quote-to-buy/insight-cards-illustration.png';
import workshopWall5562 from '../../assets/case-study/raa-quote-to-buy/workshop-wall-IMG_5562.jpg';
import workshopWall5563 from '../../assets/case-study/raa-quote-to-buy/workshop-wall-IMG_5563.jpg';
import lightningDemos from '../../assets/case-study/raa-quote-to-buy/lightning-demos.jpg';
import acceptAndPaySketch from '../../assets/case-study/raa-quote-to-buy/solution-sketch-accept-and-pay.jpg';
import winningSketch from '../../assets/case-study/raa-quote-to-buy/winning-sketch-payment-page.jpg';
import liveQuoteStart from '../../assets/case-study/raa-quote-to-buy/live-start-your-quote-page.png';
import journeyExplorer from '../../assets/case-study/raa-quote-to-buy/journey-explorer-blurred.png';

export const raaQuoteToBuy: CaseStudyData = {
	meta: {
		title: 'Quote to Buy case study | Andrew Smith',
		description:
			'Finding the real blocker in online insurance: a discovery and design sprint on RAA’s car, home and landlord insurance quote and buy journey.',
	},
	hidden: true,
	banner: {
		eyebrow: 'CASE STUDY',
		title: 'Quote to Buy',
		subtitle: 'Finding the real blocker in online insurance',
		role: 'UX Manager and sprint facilitator',
		dates: '2025 to 2026',
		name: 'Andrew Smith',
		image: teamAtWorkshopWall,
		position: 'center 40%',
	},
	sections: [
		{
			label: 'HOW I WORK',
			title: 'My design process',
			text: 'The same six boxes. This one started with a business goal and a push for quick wins.',
			link: { text: 'See my full design process', href: '/process/' },
		},
		{
			label: '2  WHO + WHAT WE KNOW',
			title: 'Where this work came from',
			tracker: [2],
			groups: [
				{
					heading: 'Our fortnightly roadmap meeting',
					items: [
						'I set it up and led it, with product, experience design and technology managers',
						'We looked at the roadmap, product strategy and what was coming from the executive',
						'We found overlaps between product streams, to share data and designers',
						'We agreed resourcing and trade-offs, and what needed to pause',
					],
				},
				{
					heading: 'How Quote to Buy started',
					items: [
						'Growing online insurance sales came to us through this meeting',
						'It went into the discovery backlog, ahead of the squad',
						'The squads kept building other features in the meantime',
						'We pulled designers, content and BAs from different squads for a two-week sprint',
						'Service design helped feed the outputs back into the Quote to Buy squad',
					],
				},
			],
		},
		{
			label: '1  PROBLEM + SUCCESS',
			title: 'The brief: grow insurance sales',
			tracker: [1],
			groups: [
				{ heading: 'The brief', items: ['Sell more insurance online, with quick wins'] },
				{
					heading: 'Problem + success',
					items: [
						'Measure: quotes turned into sales',
						'Baseline: today’s payment page',
						'Guardrail: don’t make quoting harder or lose sales',
						'Limits: legacy platform, partner approvals, the IPSI payment system',
					],
				},
				{
					heading: 'The plan',
					items: [
						'With my manager and the management group, I recommended a two-week design sprint',
						'Week 1: discovery',
						'Week 2: ideation, prototype and test',
					],
				},
			],
			images: [
				{ src: sprintTeam, alt: 'The sprint team at the workshop wall' },
				{ src: quoteScreen, alt: 'The car insurance quote screen, Your car' },
			],
			caption: 'The sprint team, and the car insurance quote',
		},
		{
			label: '2  WHO + WHAT WE KNOW',
			title: 'Week 1: gathering what we already knew',
			tracker: [2],
			groups: [
				{ heading: 'What we knew', items: ['Existing personas for car, home and landlord insurance'] },
				{
					heading: 'Week 1',
					items: [
						'The team split up: service design, content, BAs and UX',
						'Each brought what they found back to one Miro board',
					],
				},
				{
					heading: 'My part',
					items: [
						'Journey maps, research and design data',
						'The design system and current screens',
						'Worked with engineers on their payment options spike',
					],
				},
			],
			images: [
				{ src: evidenceWall, alt: 'Evidence wall, Quote to buy: what we already knew (recreated)' },
				{ src: personaQuinn, alt: 'Persona: Quick-quote Quinn' },
				{ src: personaDonald, alt: 'Persona: Detailed Donald' },
			],
			caption: 'Evidence wall (recreated, the real board stays with RAA), and two existing personas',
		},
		{
			label: '3  PAIN + PROBLEM',
			title: 'Synthesising what we found',
			tracker: [3],
			groups: [
				{
					heading: 'What we did',
					items: [
						'Turned the data into insight cards',
						'Wrote how might we questions',
						'Narrowed them to a few focus areas',
					],
				},
				{
					heading: 'What we found',
					items: [
						'Most pain was about payment',
						'“Why are there so many payment pages?”',
						'One bigger clue: members pushed to the phone to verify',
					],
				},
			],
			images: [{ src: insightCards, alt: 'Insight cards (recreated)' }],
			caption: 'Insight cards (recreated for this case study)',
		},
		{
			label: '4  RISKIEST ASSUMPTION + BET',
			title: 'Payment options became the sprint theme',
			tracker: [4],
			quoteFirst: true,
			groups: [
				{
					heading: 'The focus',
					items: ['Payment options', 'A quick win the business could deliver soon'],
				},
			],
			decisionLog: [
				{ text: 'Member matching and log in: likely the bigger win' },
				{ text: 'Bigger and costlier, so logged for later' },
			],
			quote: {
				text: 'How might we make paying simple and flexible, so members can pay the way that suits them?',
			},
			images: [
				{ src: workshopWall5562, alt: 'Wide photo of the workshop wall, with sketches and dot votes' },
				{ src: workshopWall5563, alt: 'Second wide photo of the workshop wall' },
			],
			caption: 'The workshop wall: sketches and dot votes',
		},
		{
			label: '5  IDEAS + SCREENS',
			title: 'The ideation workshop I facilitated',
			tracker: [5],
			groups: [
				{
					heading: 'The ideation workshop',
					items: [
						'I planned and facilitated it with stakeholders: 7 people, 4 hours',
						'Lightning demos and Crazy Eights',
						'Solution sketches, gallery walk and dot vote',
					],
				},
				{ heading: 'Our bet', items: ['One simple payment page: choose how and how often you pay'] },
				{ heading: 'Then', items: ['Built the prototype with the other designers'] },
			],
			images: [
				{ src: lightningDemos, alt: 'Lightning demos on the workshop wall, with post-its and dot votes' },
				{ src: acceptAndPaySketch, alt: 'Accept and pay solution sketch, with post-its and dot votes' },
				{ src: winningSketch, alt: 'Payment page solution sketch, with post-its and dot votes' },
			],
			caption: 'Lightning demos, Crazy Eights and solution sketches',
		},
		{
			label: '6  TEST + MEASURE',
			title: 'Testing the designs',
			tracker: [6],
			groups: [
				{
					heading: 'Three rounds of testing, with the other designers',
					items: [
						'Round 1, 6 people: could they pay? Yes, easily',
						'Round 2, 6 people: did they understand the words? Mostly. Half expected a yearly discount',
						'Round 3, 20 people: better than today’s page? About the same',
					],
				},
				{
					heading: 'Then',
					items: ['Wrote up the findings and played them back to the squad and executives'],
				},
			],
			takeaway:
				'The designs tested well, but today’s page already worked. Payment options alone weren’t what stopped people buying.',
		},
		{
			label: '6  TEST + MEASURE',
			title: 'What happened next',
			tracker: [6],
			groups: [
				{
					heading: 'What we learned',
					items: ['The bigger blocker was member matching', 'Members we couldn’t match were pushed to the phone'],
				},
				{
					heading: 'What happened next',
					items: [
						'Payment options are being released',
						'Log in to pre-fill your quote is live',
						'Authenticated quote flows are being looked at',
					],
				},
			],
			images: [{ src: liveQuoteStart, alt: 'Live RAA Start your quote page, with log in to pre-fill' }],
			caption: 'Live today: log in to pre-fill your quote (raa.com.au)',
		},
		{
			label: 'BEYOND THE SPRINT',
			title: 'Keeping the research visible',
			tracker: [],
			groups: [
				{
					heading: 'What I built',
					items: [
						'A journey and insight tool, built with AI',
						'Click a pain point to see the research behind it',
						'One rule: never invent a number, quote or source',
						'A playbook so other UX leads could build their own',
					],
				},
			],
			images: [{ src: journeyExplorer, alt: 'The Journey Explorer tool, business figures blurred' }],
			caption: 'The Journey Explorer I built. Business figures blurred',
		},
		{
			label: 'REFLECTION',
			title: 'What I’d do differently',
			tracker: [],
			cards: [
				{
					title: 'Test the real problem too',
					text: 'Testing their idea was right. But past research already pointed to verification, so I’d test the whole quote as a member in the same round.',
				},
				{
					title: 'Map the whole journey first',
					text: 'The sprint zoomed in on one step. The bigger lever was earlier, at member recognition.',
				},
				{
					title: 'Measure outcomes, not just usability',
					text: 'Agree the outcome up front, like quotes finished and calls to verify, and check it after release.',
				},
			],
		},
	],
	closing: {
		heading: 'Thank you',
		items: [
			{ text: 'Andrew Smith' },
			{ text: 'asmithdigital@gmail.com', href: 'mailto:asmithdigital@gmail.com' },
			{ text: 'asmithdigital.github.io/portfolio', href: '/' },
		],
	},
	related: {
		label: 'Other case study',
		title: 'RAA Travel: designing online search and book',
		href: '/case-study/raa-travel/',
	},
};
