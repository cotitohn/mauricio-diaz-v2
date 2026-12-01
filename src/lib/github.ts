import { SITE, buildDate } from './site';

export type BitacoraEntry = {
	slug: string;
	title: string;
	description: string;
	repoUrl: string;
	pagesUrl: string | null;
	lastPush: string;
};

export type BuildGithubMeta = {
	userId: number | null;
	seed: number;
};

export async function fetchGithubUserId(): Promise<number | null> {
	try {
		const response = await fetch(`https://api.github.com/users/${SITE.githubUser}`, {
			headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'mauricio-diaz-v2-build' },
		});
		if (!response.ok) return null;
		const data = (await response.json()) as { id?: number };
		return typeof data.id === 'number' ? data.id : null;
	} catch {
		return null;
	}
}

export async function resolveBuildGithubMeta(): Promise<BuildGithubMeta> {
	const userId = await fetchGithubUserId();
	return {
		userId,
		seed: userId ?? SITE.githubSeedFallback,
	};
}

export async function fetchBitacoraEntries(): Promise<BitacoraEntry[]> {
	const entries: BitacoraEntry[] = [];

	for (const repo of SITE.bitacoraRepos) {
		try {
			const response = await fetch(`https://api.github.com/repos/${SITE.githubUser}/${repo}`, {
				headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'mauricio-diaz-v2-build' },
			});
			if (!response.ok) continue;
			const data = (await response.json()) as {
				name: string;
				full_name: string;
				description: string | null;
				html_url: string;
				homepage: string | null;
				pushed_at: string | null;
			};
			const lastPush = data.pushed_at ? data.pushed_at.slice(0, 10) : buildDate();
			entries.push({
				slug: repo,
				title: data.full_name,
				description: data.description?.trim() || '—',
				repoUrl: data.html_url,
				pagesUrl: data.homepage?.trim() || null,
				lastPush,
			});
		} catch {
			continue;
		}
	}

	return entries;
}