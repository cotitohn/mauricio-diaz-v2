import { SITE } from './site';

export const PERSON_NAME = 'Mauricio Diaz';
export const STUDIO_NAME = 'CotitoHN';
export const STUDIO_FULL = 'CotitoHN Autonomous Digital Studio';

/** Stack y temas confirmados (brief §2) — solo para schema y llms. */
export const KNOWS_ABOUT = [
	'Ingeniería de producto',
	'Consultoría',
	'Software a medida',
	'Agentes de IA',
	'Flutter',
	'Dart',
	'React',
	'TypeScript',
	'PostgreSQL',
	'Docker',
] as const;

const ORIGIN = `${SITE.siteUrl}${SITE.basePath}`;
const CANONICAL_ORIGIN = SITE.canonicalSiteUrl;

/** URL absoluta en la v2 (path con o sin barra inicial). */
export function abs(path: string): string {
	const clean = path.startsWith('/') ? path.slice(1) : path;
	return `${ORIGIN}${clean}`;
}

/** URL absoluta en el sitio canónico v3 (JSON-LD, `rel=canonical`). */
export function absCanonical(path: string): string {
	const clean = path.startsWith('/') ? path.slice(1) : path;
	return `${CANONICAL_ORIGIN}${clean}`;
}

/** `rel=canonical` hacia la página equivalente en la v3. */
export function canonicalFor(locale: 'root' | 'es' | 'en'): string {
	if (locale === 'en') return absCanonical('en/');
	return absCanonical('es/');
}

export function ogLocale(locale: 'es' | 'en'): 'es_HN' | 'en_US' {
	return locale === 'en' ? 'en_US' : 'es_HN';
}

export function ogImageFor(locale: 'root' | 'es' | 'en'): string {
	if (locale === 'en') return abs('og-en.png');
	if (locale === 'es') return abs('og-es.png');
	return abs('og-root.png');
}