/** Monograma MD v2: trazo ámbar sobre fondo oscuro, semilla determinista (no copia la v1). */

export type MonogramPalette = {
	fill: string;
	stroke: string;
	strokeMuted: string;
};

const SVG_PALETTE: MonogramPalette = {
	fill: 'oklch(0.17 0.012 55)',
	stroke: 'oklch(0.78 0.14 75)',
	strokeMuted: 'oklch(0.45 0.08 70)',
};

function mulberry32(seed: number): () => number {
	let t = seed >>> 0;
	return () => {
		t += 0x6d2b79f5;
		let r = Math.imul(t ^ (t >>> 15), t | 1);
		r ^= r + Math.imul(r ^ (r >>> 7), r | 61);
		return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
	};
}

export function buildMonogramSvg(seed: number, palette: MonogramPalette = SVG_PALETTE): string {
	const rand = mulberry32(seed);
	const jitter = (base: number, spread: number) => base + (rand() - 0.5) * spread;

	const { stroke, strokeMuted, fill } = palette;

	const mLeft = jitter(22, 2.5);
	const mRight = jitter(48, 2.5);
	const mTop = jitter(18, 2);
	const mBottom = jitter(82, 2);
	const mMid = jitter(35, 3);

	const dLeft = jitter(54, 2);
	const dRight = jitter(82, 2.5);
	const dTop = jitter(20, 2);
	const dBottom = jitter(82, 2);

	return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="512" height="512" role="img" aria-label="Monograma MD de Mauricio Diaz">
  <rect width="100" height="100" fill="${fill}" rx="4"/>
  <rect x="3" y="3" width="94" height="94" fill="none" stroke="${strokeMuted}" stroke-width="0.6" rx="3"/>
  <path fill="none" stroke="${stroke}" stroke-width="3.2" stroke-linecap="square" stroke-linejoin="miter"
    d="M ${mLeft} ${mBottom} V ${mTop} L ${mMid} ${jitter(52, 4)} L ${mRight} ${mTop} V ${mBottom}"/>
  <path fill="none" stroke="${stroke}" stroke-width="3.2" stroke-linecap="round"
    d="M ${dLeft} ${dTop} C ${jitter(62, 3)} ${dTop}, ${dRight} ${jitter(38, 3)}, ${dRight} ${jitter(50, 4)} C ${dRight} ${jitter(64, 3)}, ${jitter(60, 3)} ${dBottom}, ${dLeft} ${dBottom} C ${jitter(30, 3)} ${dBottom}, ${dLeft - 2} ${jitter(64, 3)}, ${dLeft} ${jitter(50, 4)} C ${dLeft} ${jitter(36, 3)}, ${jitter(32, 3)} ${dTop}, ${dLeft} ${dTop} Z"/>
  <line x1="8" y1="92" x2="28" y2="92" stroke="${strokeMuted}" stroke-width="0.5"/>
</svg>`;
}