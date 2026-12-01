import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';
import { buildMonogramSvg } from '../src/lib/monogram.ts';
import { fetchGithubUserId } from '../src/lib/github.ts';
import { SITE } from '../src/lib/site.ts';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(root, 'public');
const generatedDir = path.join(root, 'src', 'generated');

const FILL = 'oklch(0.17 0.012 55)';
const INK = 'oklch(0.92 0.02 85)';
const ACCENT = 'oklch(0.78 0.14 75)';
const MUTED = 'oklch(0.45 0.08 70)';

function xml(value: string) {
	return String(value)
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;');
}

function wrap(text: string, width: number): string[] {
	const words = text.split(/\s+/);
	const lines: string[] = [];
	let line = '';
	for (const word of words) {
		const next = line ? `${line} ${word}` : word;
		if (next.length > width && line) {
			lines.push(line);
			line = word;
		} else {
			line = next;
		}
	}
	if (line) lines.push(line);
	return lines;
}

function monogramInner(seed: number): string {
	const svg = buildMonogramSvg(seed);
	const inner = svg.match(/<svg[^>]*>([\s\S]*)<\/svg>/i);
	return inner?.[1]?.trim() ?? '';
}

function ogSvg(opts: { seed: number; kicker: string; headline: string; line: string }): string {
	const lines = wrap(opts.line, 52);
	const body = lines
		.map(
			(row, index) =>
				`<text x="72" y="${400 + index * 44}" fill="${INK}" font-family="Georgia, serif" font-size="28">${xml(row)}</text>`,
		)
		.join('');
	return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${FILL}"/>
  <rect x="28" y="28" width="1144" height="574" fill="none" stroke="${MUTED}" stroke-width="2" rx="6"/>
  <text x="72" y="96" fill="${ACCENT}" font-family="ui-monospace, monospace" font-size="22">${xml(opts.kicker)}</text>
  <text x="72" y="220" fill="${INK}" font-family="Georgia, serif" font-size="76" font-weight="700">${xml(opts.headline)}</text>
  ${body}
  <text x="72" y="580" fill="${MUTED}" font-family="ui-monospace, monospace" font-size="20">cotitohn.github.io/mauricio-diaz-v2</text>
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

	const markSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="512" height="512">${monogramInner(seed)}</svg>`;

	await writeFile(path.join(publicDir, 'apple-touch-icon.png'), renderPng(markSvg, 180));
	await writeFile(path.join(publicDir, 'monogram.png'), renderPng(markSvg, 512));
	await writeFile(path.join(publicDir, 'favicon.ico'), renderPng(markSvg, 32));

	const esMeta = await readLandingMeta('es');
	const enMeta = await readLandingMeta('en');

	await writeFile(
		path.join(publicDir, 'og-es.png'),
		renderPng(
			ogSvg({
				seed,
				kicker: 'ES · ingeniero de producto',
				headline: 'Mauricio Diaz',
				line: esMeta.description,
			}),
			1200,
		),
	);
	await writeFile(
		path.join(publicDir, 'og-en.png'),
		renderPng(
			ogSvg({
				seed,
				kicker: 'EN · product engineer',
				headline: 'Mauricio Diaz',
				line: enMeta.description,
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
				headline: 'Mauricio Diaz',
				line: 'Ingeniero de producto. Product engineer.',
			}),
			1200,
		),
	);

	console.log(`seo-prebuild seed=${seed} source=${seedSource} date=${generatedAt}`);
}

async function readLandingMeta(locale: 'es' | 'en'): Promise<{ description: string }> {
	const yamlPath = path.join(root, 'src', 'content', 'landing', `${locale}.yaml`);
	const text = await readFile(yamlPath, 'utf8');
	const block = text.match(/^\s*description:\s*>-\s*\n((?:\s+.+\n?)+)/m);
	if (!block) {
		throw new Error(`Missing meta.description in ${locale}.yaml`);
	}
	const description = block[1]
		.split('\n')
		.map((line) => line.replace(/^\s+/, ''))
		.join(' ')
		.trim();
	return { description };
}

await main();