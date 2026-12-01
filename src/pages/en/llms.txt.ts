import type { APIRoute } from 'astro';
import { getEntry } from 'astro:content';
import { renderLlms } from '../../lib/render-markdown';
import facts from '../../generated/facts.json';

export const prerender = true;

export const GET: APIRoute = async () => {
	const entry = await getEntry('landing', 'en');
	if (!entry) throw new Error('Missing landing content: en');
	return new Response(renderLlms(entry.data, facts.generatedAt), {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
};