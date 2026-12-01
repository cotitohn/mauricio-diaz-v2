import type { CollectionEntry } from 'astro:content';
import type { BitacoraEntry, BuildGithubMeta } from './github';
import { buildDate } from './site';

type LandingEntry = CollectionEntry<'landing'>;

export function resolveLandingCopy(
	entry: LandingEntry,
	meta: BuildGithubMeta,
	bitacoraCount: number,
): LandingEntry['data'] {
	const built = buildDate();
	const buildLine =
		entry.data.locale === 'es'
			? `Build ${built}. Fecha de actualización visible en datos rápidos y FAQ.`
			: `Build ${built}. Update date shown in quick facts and FAQ.`;

	const seedLine =
		meta.userId !== null
			? entry.data.locale === 'es'
				? `Semilla del monograma: id público ${meta.userId} de github.com/cotitohn.`
				: `Monogram seed: public id ${meta.userId} from github.com/cotitohn.`
			: entry.data.locale === 'es'
				? `Semilla del monograma: valor fijo de reserva (${meta.seed}).`
				: `Monogram seed: fixed fallback (${meta.seed}).`;

	const bitacoraLine =
		entry.data.locale === 'es'
			? `${bitacoraCount} entradas leídas en este build.`
			: `${bitacoraCount} entries read in this build.`;

	const buildTag =
		entry.data.locale === 'es' ? `Fecha de build: ${built}` : `Build date: ${built}`;

	const replace = (text: string) =>
		text.replaceAll('PLACEHOLDER_BUILD', buildTag).replaceAll('PLACEHOLDER_BITACORA', bitacoraLine);

	return {
		...entry.data,
		hero: {
			...entry.data.hero,
			marginNote: `${buildLine} ${seedLine}`,
		},
		faq: {
			...entry.data.faq,
			intro: replace(entry.data.faq.intro),
			marginNote: entry.data.faq.marginNote,
		},
		quickFacts: {
			...entry.data.quickFacts,
			intro: replace(entry.data.quickFacts.intro),
		},
		bitacora: {
			...entry.data.bitacora,
			marginNote: bitacoraLine,
		},
	};
}