import { defineConfig } from 'astro/config';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildMonogramSvg } from './src/lib/monogram';
import { fetchGithubUserId } from './src/lib/github';
import { SITE } from './src/lib/site';

const root = fileURLToPath(new URL('.', import.meta.url));

async function writeMonogramFile() {
	const userId = await fetchGithubUserId();
	const seed = userId ?? SITE.githubSeedFallback;
	const svg = buildMonogramSvg(seed);
	const outDir = path.join(root, 'public');
	await fs.mkdir(outDir, { recursive: true });
	await fs.writeFile(path.join(outDir, 'monogram.svg'), svg, 'utf8');
}

function monogramIntegration() {
	return {
		name: 'monogram-build',
		hooks: {
			'astro:build:start': async () => {
				await writeMonogramFile();
			},
			'astro:server:start': async () => {
				await writeMonogramFile();
			},
		},
	};
}

export default defineConfig({
	site: 'https://cotitohn.github.io',
	base: '/mauricio-diaz-v2/',
	trailingSlash: 'always',
	output: 'static',
	integrations: [monogramIntegration()],
	i18n: {
		defaultLocale: 'es',
		locales: ['es', 'en'],
		routing: {
			prefixDefaultLocale: true,
			redirectToDefaultLocale: false,
		},
	},
});