import type { APIRoute } from 'astro';
import { getEntry } from 'astro:content';
import { renderLlmsFull } from '../lib/render-markdown';
import facts from '../generated/facts.json';

export const prerender = true;

export const GET: APIRoute = async () => {
	const entry = await getEntry('landing', 'es');
	if (!entry) throw new Error('Missing landing content: es');
	return new Response(renderLlmsFull(entry.data, facts.generatedAt), {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
};