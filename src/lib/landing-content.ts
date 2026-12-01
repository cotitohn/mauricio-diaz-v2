import type { CollectionEntry } from 'astro:content';
import type { BitacoraEntry, BuildGithubMeta } from './github';
import { buildDate } from './site';

type LandingEntry = CollectionEntry<'landing'>;

export function resolveLandingCopy(
	entry: LandingEntry,
	_meta: BuildGithubMeta,
	bitacoraCount: number,
): LandingEntry['data'] {
	const bitacoraLine =
		entry.data.locale === 'es'
			? `${bitacoraCount} entradas leídas en este build.`
			: `${bitacoraCount} entries read in this build.`;

	const built = buildDate();
	const buildTag =
		entry.data.locale === 'es' ? `Fecha de build: ${built}` : `Build date: ${built}`;

	const replace = (text: string) =>
		text.replaceAll('PLACEHOLDER_BUILD', buildTag).replaceAll('PLACEHOLDER_BITACORA', bitacoraLine);

	const m = (text: string) => replace(text);

	return {
		...entry.data,
		hero: { ...entry.data.hero, marginNote: m(entry.data.hero.marginNote) },
		services: { ...entry.data.services, marginNote: m(entry.data.services.marginNote) },
		howWork: { ...entry.data.howWork, marginNote: m(entry.data.howWork.marginNote) },
		stack: { ...entry.data.stack, marginNote: m(entry.data.stack.marginNote) },
		education: { ...entry.data.education, marginNote: m(entry.data.education.marginNote) },
		confidentiality: {
			...entry.data.confidentiality,
			marginNote: m(entry.data.confidentiality.marginNote),
		},
		bitacora: { ...entry.data.bitacora, marginNote: m(entry.data.bitacora.marginNote) },
		faq: {
			...entry.data.faq,
			intro: m(entry.data.faq.intro),
			marginNote: m(entry.data.faq.marginNote),
		},
		quickFacts: {
			...entry.data.quickFacts,
			intro: m(entry.data.quickFacts.intro),
			marginNote: m(entry.data.quickFacts.marginNote),
		},
		contact: { ...entry.data.contact, marginNote: m(entry.data.contact.marginNote) },
	};
}