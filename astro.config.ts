import { defineConfig } from 'astro/config';

export default defineConfig({
	site: 'https://cotitohn.github.io',
	base: '/mauricio-diaz-v2/',
	trailingSlash: 'always',
	output: 'static',
	i18n: {
		defaultLocale: 'es',
		locales: ['es', 'en'],
		routing: {
			prefixDefaultLocale: true,
			redirectToDefaultLocale: false,
		},
	},
});