import { defineConfig } from 'astro/config';
import { spawnSync } from 'node:child_process';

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
	integrations: [seoRefreshIntegration()],
	i18n: {
		defaultLocale: 'es',
		locales: ['es', 'en'],
		routing: {
			prefixDefaultLocale: true,
			redirectToDefaultLocale: false,
		},
	},
});