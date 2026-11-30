// RAA Travel case study. All words and images for /case-study/raa-travel/ live here.
// See ./types.ts (CaseStudySection) for what each field does.
//
// Source of truth: case-study-web-copy-v7.md and RAA-Travel-case-study-v9.pptx.
// One section per slide, in deck order, with the words exactly as written there.
// Images follow the deck's reading order on each slide.
import type { CaseStudyData } from './types';
import sprintTeamAtWindow from '../../assets/case-study/raa-travel/design-sprint-day-1-goal.jpg';
import inStoreWoman from '../../assets/case-study/raa-travel/in-store-member-interview.png';
import inStoreOlderMan from '../../assets/case-study/raa-travel/in-store-member-interview-older-man.jpg';
import journeyMapWhiteboard from '../../assets/case-study/raa-travel/design-sprint-day-1-whiteboard.jpg';
import storyboardWhiteboard from '../../assets/case-study/raa-travel/sprint-voting-on-ideas.jpg';
import teamSketching from '../../assets/case-study/raa-travel/sprint-team-sketching.jpg';
import solutionSketch from '../../assets/case-study/raa-travel/sprint-solution-sketch-red-dot-votes.jpg';
import sprintPrototype from '../../assets/case-study/raa-travel/sprint-prototype-home.png';
import u1Persona from '../../assets/case-study/raa-travel/u1-persona.png';
import agentWorkshopWall from '../../assets/case-study/raa-travel/workshop-wall-customer-tasks.jpg';
import u1JourneyMap from '../../assets/case-study/raa-travel/u1-persona-journey-map.png';
import mobileFlow from '../../assets/case-study/raa-travel/mobile-flow-annotated.png';
import susResult from '../../assets/case-study/raa-travel/u1-sus-result.png';
import liveDesktop from '../../assets/case-study/raa-travel/live-site-holiday-page.png';
import liveMobile from '../../assets/case-study/raa-travel/live-site-mobile-results.png';
import memberPriceBanners from '../../assets/case-study/raa-travel/after-launch-member-price-banners.png';
import manageBooking from '../../assets/case-study/raa-travel/after-launch-manage-booking.png';
import experiencesSearch from '../../assets/case-study/raa-travel/after-launch-experiences-predictive-search.png';
import searchSuggestions from '../../assets/case-study/raa-travel/after-launch-search-suggestions.png';

export const raaTravel: CaseStudyData = {
	meta: {
		title: 'RAA Travel case study | Andrew Smith',
		description:
			'Designing online search and book for RAA Travel: leading the UX from the first design sprint in 2019 through to launch, live-site research in 2022 and the work that followed.',
	},
	hidden: true,
	banner: {
		eyebrow: 'CASE STUDY',
		title: 'RAA Travel',
		subtitle: 'Designing online search and book',
		role: 'Lead UX',
		dates: '2019 to 2022',
		name: 'Andrew Smith',
		image: sprintTeamAtWindow,
		// Shows people from about chest height up, with the sticky notes on the window.
		position: 'center 25%',
	},
	sections: [
		{
			label: 'HOW I WORK',
			title: 'My design process',
			text: 'These six boxes are my design process. The situation decides where I start.',
			link: { text: 'See my full design process', href: '/process/' },
		},
		{
			label: '2  WHO + WHAT WE KNOW',
			title: 'First, what we already knew',
			tracker: [2],
			groups: [
				{
					heading: 'What I did',
					items: [
						'Reviewed the travel strategy and CX research',
						'Reviewed member segmentation and industry reports',
						'Talked to members as they walked into our Mile End store',
					],
				},
				{
					heading: 'What we knew',
					items: [
						'Strategy: be members’ number one choice for travel',
						'1,104 members surveyed: they want trust, easy prices and a person to talk to',
					],
				},
				{ heading: 'What we didn’t know', items: ['How people research and book travel online'] },
			],
			images: [
				{ src: inStoreWoman, alt: 'In-store interview with a woman in a pink leopard-print scarf, Mile End travel store' },
				{ src: inStoreOlderMan, alt: 'In-store interview with an older man in the Mile End travel store' },
			],
			caption: 'In-store member interviews, Mile End',
		},
		{
			label: 'DESIGN SPRINT  DAY 1',
			title: 'Then we ran a five-day design sprint',
			tracker: [1, 2, 3],
			groups: [
				{
					heading: 'Day 1: the problem',
					items: [
						'Change: travel was only sold in store and by phone',
						'Measure: more travel booked online',
						'Baseline: none, tracking wasn’t set up',
						'Guardrails: keep member trust, work with our agents',
						'Limits: one developer, build in house (I flagged the risk)',
						'Solution: already decided, search and book flights and hotels',
					],
				},
				{
					heading: 'Day 1: who and the journey',
					items: ['Interviewed experts across the business', 'Mapped the customer journey'],
				},
			],
			images: [
				{ src: journeyMapWhiteboard, alt: 'Andrew pointing at the whiteboard journey map on day 1 of the sprint' },
			],
			caption: 'Mapping the journey and writing the goal on day 1',
		},
		{
			label: 'DESIGN SPRINT  DAYS 2 TO 5',
			title: 'Sketching, voting, prototyping and testing',
			tracker: [4, 5, 6],
			groups: [
				{
					heading: 'Days 2 and 3',
					items: ['Sketched ideas, then voted on them', 'The vote became our bet', 'Storyboarded the bet'],
				},
				{ heading: 'Day 4', items: ['Built a prototype in Axure'] },
				{ heading: 'Day 5', items: ['Tested it with five members'] },
				{ heading: 'Outcome', items: ['A tested prototype and vision to build from'] },
			],
			images: [
				{ src: storyboardWhiteboard, alt: 'Storyboard whiteboard covered in yellow post-it notes' },
				{ src: teamSketching, alt: 'The team sketching at the table' },
				{ src: solutionSketch, alt: 'A solution sketch with post-it notes and red dot votes' },
				{ src: sprintPrototype, alt: 'The sprint prototype: holiday search results screen' },
			],
			caption: 'Storyboard, sketching, dot votes and the sprint prototype',
		},
		{
			label: 'DECISION LOG',
			title: 'Then COVID changed the plan',
			tracker: [],
			groups: [
				{
					heading: 'What happened',
					items: [
						'The sprint was done and the prototype tested',
						'COVID hit, and the in-house build was cut',
						'The business reviewed vendors and chose Vibe',
						'I sat in on the vendor review',
					],
				},
				{
					heading: 'What I did',
					items: ['Logged each decision', 'Wrote down the new risks and limits', 'Analysed the vendor’s demo sites'],
				},
			],
			decisionLog: [
				{ heading: 'Made by the business', text: 'Search and book online, with flights and accommodation first' },
				{ heading: 'Flagged as a risk', text: 'Build it in house, with one developer' },
				{ heading: 'After COVID hit', text: 'In-house build cut' },
				{
					heading: 'Vendor chosen',
					text: 'Vibe, with no documentation, and screens like search results we couldn’t change',
				},
			],
		},
		{
			label: '2  WHO + WHAT WE KNOW',
			title: 'Back to research: workshops and U1',
			tracker: [2],
			groups: [
				{ heading: 'Why', items: ['I needed designs, flows and specs ready for Vibe'] },
				{
					heading: 'What I did',
					items: [
						'Ran workshops with stakeholders',
						'Ran a journey map workshop with our travel agents',
						'Brought in U1, a research agency, and ran it end to end',
						'29 members and non-members',
					],
				},
			],
			quote: { text: 'Scary how common it is that people don’t know we do travel.', cite: 'Travel agent' },
			images: [
				{ src: u1Persona, alt: 'U1 persona sheet for Ali' },
				{ src: agentWorkshopWall, alt: 'Travel agent workshop post-it wall' },
			],
			caption: 'Travel agent workshop, and a persona from the U1 research (credit U1)',
		},
		{
			label: '3  JOURNEY + PAIN',
			title: 'What U1 found',
			tracker: [3],
			groups: [
				{ heading: 'What U1 gave us', items: ['A journey map and personas from the research'] },
				{
					heading: 'The three big pains',
					items: [
						'People didn’t know RAA did travel',
						'They won’t book without enough information',
						'They want to book online, and talk to a person when it matters',
					],
				},
			],
			quote: {
				text: 'I’d be happy to give it a go because you are RAA, but if it didn’t work the first time, I wouldn’t come back.',
			},
			images: [{ src: u1JourneyMap, alt: 'U1 journey map for Ali, 32' }],
			caption: 'Journey map from the U1 research (credit U1)',
		},
		{
			label: '5 AND 6  IDEAS + TEST',
			title: 'Iterating the designs for the Vibe platform',
			tracker: [5, 6],
			groups: [
				{
					heading: 'Iterate',
					items: [
						'Took the sprint designs and iterated on what U1 found',
						'Defined the flows with the BA, project manager and stakeholders',
						'Information architecture: a Treejack tree test (41) and a card sort (15)',
					],
				},
				{
					heading: 'What changed',
					items: [
						'One central search, with filters after',
						'Flights given their own path',
						'A menu built from the tree test and card sort',
					],
				},
				{
					heading: 'Platform',
					items: [
						'No documentation, so I worked with the engineers and Vibe',
						'Wrote a UX spec to fit our design to the platform',
						'Search results couldn’t change, so we used labels and CSS',
					],
				},
				{ heading: 'Launch', items: ['Hotels in December 2021, then flights and car hire'] },
			],
			images: [{ src: mobileFlow, alt: 'Mobile flow diagram, handing off to the vendor’s booking flow' }],
			caption: 'Mobile flow, handing off to the vendor’s booking flow (2021)',
		},
		{
			label: '6  TEST + MEASURE',
			title: 'Testing the live site with U1',
			tracker: [6],
			stat: {
				value: '70.6',
				label: 'Usability score from 32 sessions with U1, five months after launch (May 2022). Just above the average of about 68',
			},
			groups: [
				{
					heading: 'What U1 found',
					items: [
						'Too many clicks to reach a destination',
						'Hard to get back home from partner sites',
						'Unclear if prices were for members',
						'The enquiry form felt like hard work',
					],
				},
				{ heading: 'What I did', items: ['Shared it with the project team, and into the backlog'] },
			],
			images: [
				{ src: susResult, alt: 'SUS result graphic from U1' },
				{ src: liveDesktop, alt: 'Live site on desktop: cruise holiday page' },
				{ src: liveMobile, alt: 'Live site on mobile: Waikiki hotel' },
			],
			caption: 'SUS result (credit U1), and the live site on desktop and mobile',
		},
		{
			label: 'AFTER LAUNCH',
			title: 'Ongoing support after launch',
			tracker: [6],
			groups: [
				{
					heading: 'What I did',
					items: [
						'Member price banners',
						'Experiences and car hire search',
						'New design system components',
						'QA and accessibility checks',
					],
				},
				{
					heading: 'How',
					items: ['No formal squad, so I kept feeding research back to the project team'],
				},
			],
			images: [
				{ src: memberPriceBanners, alt: 'Member price banner options' },
				{ src: manageBooking, alt: 'Manage booking, desktop and mobile' },
				{ src: experiencesSearch, alt: 'Experiences predictive search' },
				{ src: searchSuggestions, alt: 'Search suggestions: places and products' },
			],
			caption: 'Member price banners, manage booking, and experiences search',
		},
		{
			label: 'REFLECTION',
			title: 'What I’d do differently',
			tracker: [],
			cards: [
				{
					title: 'Do discovery before the sprint',
					text: 'We ran the sprint before the deep research. I’d do discovery first, so the sprint starts from evidence.',
				},
				{
					title: 'Agree the number at kickoff',
					text: 'Tracking was never set up, so I can’t show a before and after. Now tracking goes in the acceptance criteria.',
				},
				{
					title: 'Get the platform limits first',
					text: 'We designed the ideal before the platform was chosen. Now I put technical limits on the table at the start.',
				},
				{
					title: 'Close the loop after launch',
					text: 'With no squad, I fed findings back myself. I’d agree who owns that before go-live.',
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
		title: 'Quote to Buy: finding the real blocker in online insurance',
		href: '/case-study/raa-quote-to-buy/',
	},
};
