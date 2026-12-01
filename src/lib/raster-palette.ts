/**
 * sRGB hex equivalents of tokens.css OKLCH (for @resvg/resvg-js rasterization only).
 * Browser-facing SVG/CSS keep OKLCH.
 */
export const RASTER_PALETTE = {
	paper: '#140e0a',
	ink: '#ede7db',
	accent: '#eba941',
	muted: '#8e8479',
	mutedStroke: '#714d1d',
} as const;