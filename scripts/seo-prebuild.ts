import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';
import { buildMonogramSvg } from '../src/lib/monogram.ts';
import { RASTER_PALETTE } from '../src/lib/raster-palette.ts';
import { fetchGithubUserId } from '../src/lib/github.ts';
import { SITE } from '../src/lib/site.ts';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(root, 'public');
const generatedDir = path.join(root, 'src', 'generated');

const MONOGRAM_RASTER = {
	fill: RASTER_PALETTE.paper,
	stroke: RASTER_PALETTE.accent,
	strokeMuted: RASTER_PALETTE.mutedStroke,
} as const;

function xml(value: string) {
	return String(value)
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;');
}

function monogramInner(seed: number): string {
	const svg = buildMonogramSvg(seed, MONOGRAM_RASTER);
	const inner = svg.match(/<svg[^>]*>([\s\S]*)<\/svg>/i);
	return inner?.[1]?.trim() ?? '';
}

function ogSvg(opts: { seed: number; kicker: string; subtitle: string }): string {
	const { paper, ink, accent, muted, mutedStroke } = RASTER_PALETTE;
	return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${paper}"/>
  <rect x="28" y="28" width="1144" height="574" fill="none" stroke="${mutedStroke}" stroke-width="2" rx="6"/>
  <text x="72" y="96" fill="${accent}" font-family="ui-monospace, monospace" font-size="22">${xml(opts.kicker)}</text>
  <text x="72" y="220" fill="${ink}" font-family="Georgia, serif" font-size="76" font-weight="700">Mauricio Diaz</text>
  <text x="72" y="300" fill="${muted}" font-family="Georgia, serif" font-size="36">${xml(opts.subtitle)}</text>
  <text x="72" y="580" fill="${mutedStroke}" font-family="ui-monospace, monospace" font-size="20">cotitohn.github.io/mauricio-diaz-v2</text>
  <svg x="910" y="150" width="220" height="220" viewBox="0 0 100 100">${monogramInner(opts.seed)}</svg>
</svg>`;
}

function renderPng(svg: string, width: number): Buffer {
	const resvg = new Resvg(svg, {
		fitTo: { mode: 'width', value: width },
		font: { loadSystemFonts: true },
	});
	return Buffer.from(resvg.render().asPng());
}

async function main() {
	const userId = await fetchGithubUserId();
	const seed = userId ?? SITE.githubSeedFallback;
	const seedSource = userId === null ? 'fixed' : 'github';
	const generatedAt = new Date().toISOString().slice(0, 10);

	const facts = {
		generatedAt,
		seed,
		seedSource,
	};

	await mkdir(generatedDir, { recursive: true });
	await mkdir(publicDir, { recursive: true });
	await writeFile(path.join(generatedDir, 'facts.json'), `${JSON.stringify(facts, null, 2)}\n`);

	const monogramFull = buildMonogramSvg(seed);
	await writeFile(path.join(publicDir, 'monogram.svg'), monogramFull, 'utf8');
	await writeFile(path.join(publicDir, 'favicon.svg'), monogramFull, 'utf8');

	const markSvg = buildMonogramSvg(seed, MONOGRAM_RASTER);

	await writeFile(path.join(publicDir, 'apple-touch-icon.png'), renderPng(markSvg, 180));
	await writeFile(path.join(publicDir, 'monogram.png'), renderPng(markSvg, 512));
	await writeFile(path.join(publicDir, 'favicon.ico'), renderPng(markSvg, 32));

	await writeFile(
		path.join(publicDir, 'og-es.png'),
		renderPng(
			ogSvg({
				seed,
				kicker: 'ES · cotitohn.github.io/mauricio-diaz-v2',
				subtitle: 'Ingeniero de producto',
			}),
			1200,
		),
	);
	await writeFile(
		path.join(publicDir, 'og-en.png'),
		renderPng(
			ogSvg({
				seed,
				kicker: 'EN · cotitohn.github.io/mauricio-diaz-v2',
				subtitle: 'Product engineer',
			}),
			1200,
		),
	);
	await writeFile(
		path.join(publicDir, 'og-root.png'),
		renderPng(
			ogSvg({
				seed,
				kicker: 'ES · EN',
				subtitle: 'Ingeniero de producto · Product engineer',
			}),
			1200,
		),
	);

	console.log(`seo-prebuild seed=${seed} source=${seedSource} date=${generatedAt}`);
}

await main();