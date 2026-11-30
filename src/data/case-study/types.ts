// Shapes for case study pages. Each case study keeps all of its words and image
// references in one data file next to this one, for example raa-travel.ts.
//
// How a data file becomes a page (see src/layouts/CaseStudy.astro):
// - Each slide is a subheading (H3) in the "On this page" menu.
// - Consecutive slides with the same stage label share one section (H2).
// - Blocks render in the order listed. Images sit to the right of the text on
//   wide screens and under it on small screens, with the caption as alt text
//   unless `alt` is given.
import type { ImageMetadata } from 'astro';

export type CaseStudyImage = {
	src: ImageMetadata;
	/** Shown under the image. Also used as the alt text when `alt` is not set. */
	caption?: string;
	/** Needed when there is no caption. */
	alt?: string;
};

export type CaseStudyBlock =
	/** Running text: one string per paragraph. */
	| { type: 'text'; paragraphs: string[] }
	/** A short intro line, slightly larger than running text. */
	| { type: 'lead'; text: string }
	/** A small heading (H4) with optional bullet points under it. */
	| { type: 'list'; heading?: string; items: string[] }
	/** Quote callout. Use an array for several quotes that share one attribution. */
	| { type: 'quote'; text: string | string[]; cite?: string }
	/** Big number callouts in a row. */
	| { type: 'stats'; items: { value: string; label: string }[] }
	/** Numbered points with a title and a line of detail. */
	| { type: 'points'; items: { title: string; text: string }[] }
	/** A table with a header row. Every row has one cell per column. */
	| { type: 'table'; caption: string; columns: string[]; rows: string[][] }
	/** Horizontal timeline that stacks on small screens. */
	| { type: 'timeline'; items: { date: string; title: string; text: string }[] }
	/** Numbered cards, used for "What I'd do differently". */
	| { type: 'cards'; items: { title: string; text: string }[] }
	/** A short standout note, for example the takeaway under a table. */
	| { type: 'note'; text: string };

export type CaseStudySlide = {
	/** Stage label shown above the slide title, for example { number: '02', label: 'Understand' }. */
	stage: { number?: string; label: string };
	/**
	 * Slide title, used as the subheading and listed under its section in the menu.
	 * Leave it out when a section has a single slide that needs no subheading.
	 */
	title?: string;
	blocks: CaseStudyBlock[];
	images?: CaseStudyImage[];
	/**
	 * 'grid' puts the images under the text in a two-column grid (one column on
	 * small screens), for sets of related screenshots. By default images sit beside the text.
	 */
	imageLayout?: 'grid';
};

/** A box in the six-box design process. See src/components/case-study/ProcessTracker.astro. */
export type ProcessStep = 1 | 2 | 3 | 4 | 5 | 6;

/**
 * One section of a slide-matched case study (one slide in the deck). Rendered by
 * src/components/case-study/CaseStudySection.astro, in this order: label, heading,
 * tracker, text, big number, dot-point groups, takeaway, quote, reflection cards,
 * then images with one shared caption. The decision log sits beside the text.
 */
export type CaseStudySection = {
	/** Small teal label above the heading, for example '2  WHO + WHAT WE KNOW'. */
	label: string;
	/** Section heading (H2). Also its entry in the "On this page" menu. */
	title: string;
	/** Boxes lit in the process tracker. `[]` shows the tracker with none lit. Leave out for no tracker. */
	tracker?: ProcessStep[];
	/** A single line of text under the heading. */
	text?: string;
	/** A link under the text. `href` is a site path without the base, for example '/process/'. */
	link?: { text: string; href: string };
	/** Big teal number with a line under it. */
	stat?: { value: string; label: string };
	/** Dot-point groups, each with a small teal label (H3). */
	groups?: { heading: string; items: string[] }[];
	/** Large teal line after the dot points. */
	takeaway?: string;
	quote?: { text: string; cite?: string };
	/** Shows the quote before the dot-point groups instead of after them. */
	quoteFirst?: boolean;
	/**
	 * Light grey "Decision log" card beside the text. Entries with a heading show as
	 * heading and line; entries without one show as dot points.
	 */
	decisionLog?: { heading?: string; text: string }[];
	/** Light grey lesson cards, side by side on wide screens. */
	cards?: { title: string; text: string }[];
	/** Every image needs alt text. The caption below is shared by all of them. */
	images?: (CaseStudyImage & { alt: string })[];
	caption?: string;
};

export type CaseStudyData = {
	/** Page <title> and meta description. */
	meta: { title: string; description: string };
	/** Adds noindex. Keep the page out of the sitemap in astro.config.mjs too. */
	hidden?: boolean;
	banner: {
		eyebrow: string;
		title: string;
		subtitle: string;
		role: string;
		dates: string;
		image: ImageMetadata;
		/** The banner image is decorative behind the title, so this is usually empty. */
		alt?: string;
		/** CSS object-position for the cropped background, for example 'center top'. */
		position?: string;
		/** Name line under the role and dates. */
		name?: string;
	};
	/** Opening paragraph under the banner, before the first section. */
	intro?: string;
	/** Slide-style content, grouped by stage. Use either `slides` or `sections`. */
	slides?: CaseStudySlide[];
	/** One section per deck slide, each with its own heading and process tracker. */
	sections?: CaseStudySection[];
	/**
	 * "Thank you" block at the end. Items are shown in a row, split by a divider.
	 * `href` is a site path without the base (for example '/'), or a mailto: link.
	 */
	closing?: { heading: string; items: { text: string; href?: string }[] };
	/** Link to the other case study at the bottom of the page. `href` is a site path, without the base. */
	related: { label: string; title: string; href: string };
};

/** A section in the "On this page" menu, built by the layout from the slides. */
export type CaseStudyNavSection = {
	id: string;
	number?: string;
	label: string;
	slides: { id: string; title: string }[];
};
