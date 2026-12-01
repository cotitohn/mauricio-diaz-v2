/**
 * QA: scroll-driven review pass (Chromium + Playwright).
 * Exit 0 if trail grows and beam moves after scroll.
 */
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const base = '/mauricio-diaz-v2';

function contentType(file) {
	if (file.endsWith('.html')) return 'text/html; charset=utf-8';
	if (file.endsWith('.css')) return 'text/css; charset=utf-8';
	if (file.endsWith('.js')) return 'text/javascript; charset=utf-8';
	if (file.endsWith('.png')) return 'image/png';
	if (file.endsWith('.svg')) return 'image/svg+xml';
	if (file.endsWith('.woff2')) return 'font/woff2';
	return 'application/octet-stream';
}

function startServer() {
	return new Promise((resolve) => {
		const server = createServer(async (req, res) => {
			try {
				let urlPath = req.url?.split('?')[0] ?? '/';
				if (urlPath.endsWith('/')) urlPath += 'index.html';
				const rel = urlPath.startsWith(base) ? urlPath.slice(base.length) : urlPath;
				const filePath = path.join(dist, rel.replace(/^\//, ''));
				const body = await readFile(filePath);
				res.writeHead(200, { 'Content-Type': contentType(filePath) });
				res.end(body);
			} catch {
				res.writeHead(404);
				res.end('not found');
			}
		});
		server.listen(0, '127.0.0.1', () => {
			const { port } = server.address();
			resolve({ server, origin: `http://127.0.0.1:${port}${base}` });
		});
	});
}

async function main() {
	const { server, origin } = await startServer();
	const browser = await chromium.launch();
	const page = await browser.newPage();
	await page.emulateMedia({ reducedMotion: 'no-preference' });

	try {
		await page.goto(`${origin}/es/`, { waitUntil: 'networkidle' });

		const before = await page.evaluate(() => {
			const trail = document.querySelector('.review-pass__trail');
			const beam = document.querySelector('.review-pass__beam');
			if (!trail || !beam) return null;
			const trailStyle = getComputedStyle(trail);
			const beamStyle = getComputedStyle(beam);
			const beamBox = beam.getBoundingClientRect();
			return {
				supportsScrollTimeline: CSS.supports('animation-timeline: scroll()'),
				trailAnimationName: trailStyle.animationName,
				trailTimeline: trailStyle.animationTimeline,
				trailTransform: trailStyle.transform,
				beamAnimationName: beamStyle.animationName,
				beamTimeline: beamStyle.animationTimeline,
				beamTop: beamStyle.top,
				trailScaleY: trailStyle.transform,
			};
		});

		if (!before) throw new Error('Missing .review-pass elements');
		if (before.trailAnimationName === 'none') {
			throw new Error(`Invalid CSS: trail animation-name is none (timeline ${before.trailTimeline})`);
		}

		await page.evaluate(() => {
			const max = document.documentElement.scrollHeight - window.innerHeight;
			window.scrollTo(0, Math.max(0, Math.floor(max * 0.55)));
		});
		await page.waitForTimeout(150);

		const after = await page.evaluate(() => {
			const trail = document.querySelector('.review-pass__trail');
			const beam = document.querySelector('.review-pass__beam');
			const trailStyle = getComputedStyle(trail);
			const beamStyle = getComputedStyle(beam);
			const m = trailStyle.transform.match(/matrix\([^,]+,[^,]+,[^,]+,([^,]+),/);
			const scaleY = m ? Number.parseFloat(m[1]) : 0;
			return {
				beamTop: beamStyle.top,
				beamProgress: beam.getAnimations()[0]?.effect?.getComputedTiming().progress,
				trailScaleY: scaleY,
			};
		});

		const trailGrew = after.trailScaleY > 0.35;
		const beamTopBefore = Number.parseFloat(before.beamTop);
		const beamTopAfter = Number.parseFloat(after.beamTop);
		const beamMoved = beamTopAfter > beamTopBefore + 500;

		if (!trailGrew) {
			throw new Error(`Trail did not grow (scaleY=${after.trailScaleY})`);
		}
		if (!beamMoved) {
			throw new Error(
				`Beam did not travel (top before=${before.beamTop}, after=${after.beamTop}, progress=${after.beamProgress})`,
			);
		}

		console.log(
			JSON.stringify({
				ok: true,
				trailScaleY: after.trailScaleY,
				beamTopBefore: before.beamTop,
				beamTopAfter: after.beamTop,
				beamProgress: after.beamProgress,
			}),
		);
	} finally {
		await browser.close();
		server.close();
	}
}

main().catch((err) => {
	console.error(err);
	process.exit(1);
});