import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

function runSeoPrebuild() {
	const result = spawnSync('npx', ['tsx', 'scripts/seo-prebuild.ts'], {
		stdio: 'inherit',
		shell: true,
	});
	if (result.status !== 0) {
		throw new Error('seo-prebuild failed');
	}
}

runSeoPrebuild();

const facts = JSON.parse(
	readFileSync(new URL('./src/generated/facts.json', import.meta.url), 'utf8'),
) as { generatedAt: string };

const ORIGIN = 'https://cotitohn.github.io/mauricio-diaz-v2';
const PAGES = [`${ORIGIN}/`, `${ORIGIN}/es/`, `${ORIGIN}/en/`];
const ALTERNATES = [
	{ lang: 'es', url: `${ORIGIN}/es/` },
	{ lang: 'en', url: `${ORIGIN}/en/` },
	{ lang: 'x-default', url: `${ORIGIN}/` },
];

function seoRefreshIntegration() {
	return {
		name: 'seo-refresh-dev',
		hooks: {
			'astro:server:start': async () => {
				runSeoPrebuild();
			},
		},
	};
}

export default defineConfig({
	site: 'https://cotitohn.github.io',
	base: '/mauricio-diaz-v2/',
	trailingSlash: 'always',
	output: 'static',
	integrations: [
		seoRefreshIntegration(),
		sitemap({
			lastmod: new Date(`${facts.generatedAt}T00:00:00Z`),
			filter(page) {
				return PAGES.includes(page);
			},
			serialize(item) {
				const url = item.url.endsWith('/') ? item.url : `${item.url}/`;
				if (PAGES.includes(url)) {
					item.url = url;
					item.links = ALTERNATES;
				}
				return item;
			},
		}),
	],
	i18n: {
		defaultLocale: 'es',
		locales: ['es', 'en'],
		routing: {
			prefixDefaultLocale: true,
			redirectToDefaultLocale: false,
		},
	},
});