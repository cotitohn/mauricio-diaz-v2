import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const marginNote = z.string();

const serviceBlock = z.object({
	id: z.string(),
	title: z.string(),
	problem: z.string(),
	outcome: z.string(),
});

const stackLayer = z.object({
	id: z.string(),
	label: z.string(),
	title: z.string(),
	body: z.string(),
});

const faqItem = z.object({
	question: z.string(),
	answer: z.string(),
});

const quickFact = z.object({
	label: z.string(),
	value: z.string(),
	link: z.string().url().optional(),
});

const landing = defineCollection({
	loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/landing' }),
	schema: z.object({
		locale: z.enum(['es', 'en']),
		meta: z.object({
			pageTitle: z.string(),
			jobTitle: z.string(),
			description: z.string(),
			ogAlt: z.string(),
		}),
		nav: z.object({
			skipLabel: z.string(),
			contactLabel: z.string(),
			sections: z.array(
				z.object({
					href: z.string(),
					label: z.string(),
				}),
			),
		}),
		hero: z.object({
			name: z.string(),
			jobTitle: z.string(),
			lead: z.string(),
			seeking: z.string(),
			ctaLabel: z.string(),
			phoneDisplay: z.string(),
			marginNote: marginNote,
		}),
		services: z.object({
			id: z.string(),
			title: z.string(),
			intro: z.string(),
			items: z.array(serviceBlock).length(3),
			marginNote: marginNote,
		}),
		howWork: z.object({
			id: z.string(),
			title: z.string(),
			paragraphs: z.array(z.string()),
			marginNote: marginNote,
		}),
		stack: z.object({
			id: z.string(),
			title: z.string(),
			intro: z.string(),
			layers: z.array(stackLayer).length(4),
			marginNote: marginNote,
		}),
		education: z.object({
			id: z.string(),
			title: z.string(),
			body: z.string(),
			marginNote: marginNote,
		}),
		confidentiality: z.object({
			id: z.string(),
			title: z.string(),
			body: z.string(),
			marginNote: marginNote,
		}),
		bitacora: z.object({
			id: z.string(),
			title: z.string(),
			intro: z.string(),
			notClientCases: z.string(),
			marginNote: marginNote,
		}),
		faq: z.object({
			id: z.string(),
			title: z.string(),
			intro: z.string(),
			items: z.array(faqItem).length(6),
			marginNote: marginNote,
		}),
		quickFacts: z.object({
			id: z.string(),
			title: z.string(),
			intro: z.string(),
			rows: z.array(quickFact),
			marginNote: marginNote,
		}),
		contact: z.object({
			id: z.string(),
			title: z.string(),
			lead: z.string(),
			phoneDisplay: z.string(),
			ctaLabel: z.string(),
			noEmailNote: z.string(),
			noScheduleNote: z.string(),
			messagePreviewLabel: z.string(),
			messagePreview: z.string(),
			marginNote: marginNote,
		}),
		footer: z.object({
			studioLinkLabel: z.string(),
			updatedLabel: z.string(),
			monogramNote: z.string(),
			fontCreditsLabel: z.string(),
			fontCredits: z.array(
				z.object({
					label: z.string(),
					href: z.string(),
				}),
			),
			revisionNote: z.string(),
			langLabel: z.string(),
		}),
	}),
});

const gate = defineCollection({
	loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/gate' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		ogAlt: z.string(),
		titleEn: z.string(),
		descriptionEn: z.string(),
		heading: z.string(),
		choose: z.string(),
		esLabel: z.string(),
		enLabel: z.string(),
	}),
});

export const collections = { landing, gate };