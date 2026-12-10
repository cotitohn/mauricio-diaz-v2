export const SITE = {
	basePath: '/mauricio-diaz-v2/',
	siteUrl: 'https://cotitohn.github.io',
	whatsappNumber: '50433957261',
	whatsappDisplay: '+504 3395-7261',
	whatsappMessage: {
		es: 'Hola Mauricio Diaz, quiero hablar de un proyecto o de consultoría.',
		en: 'Hello Mauricio Diaz, I want to talk about a project or consulting.',
	},
	linkedIn: 'https://www.linkedin.com/in/mauriciodiazhn/',
	github: 'https://github.com/cotitohn',
	studio: 'https://cotitohn.github.io/',
	v1Canonical: 'https://cotitohn.github.io/mauricio-diaz/',
	/** Sitio canónico elegido por Mau (10 dic 2026). Metadatos de la v2 apuntan aquí. */
	canonicalSiteUrl: 'https://cotitohn.github.io/mauricio-diaz-v3/',
	githubUser: 'cotitohn',
	githubSeedFallback: 8675309,
	bitacoraRepos: ['demos-locales', 'cotitohn.github.io'] as const,
} as const;

export function whatsappHref(locale: 'es' | 'en'): string {
	const text = encodeURIComponent(SITE.whatsappMessage[locale]);
	return `https://wa.me/${SITE.whatsappNumber}?text=${text}`;
}

export function buildDate(): string {
	return new Date().toISOString().slice(0, 10);
}

export function localePath(locale: 'es' | 'en'): string {
	return `${SITE.basePath}${locale}/`;
}