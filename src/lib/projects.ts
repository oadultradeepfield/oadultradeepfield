import { Octokit } from '@octokit/rest';
import { GITHUB_PERSONAL_ACCESS_TOKEN } from 'astro:env/server';
import { GITHUB_USERNAME } from './site';

export interface Project {
	readonly name: string;
	readonly description: string;
	readonly htmlUrl: string;
	readonly topics: readonly string[];
	readonly stargazersCount: number;
}

const DEFAULT_PROJECT_LIMIT = 9;
const compactNumber = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 });

let cachedProjects: Promise<Project[]> | undefined;

export async function getProjects(limit?: number): Promise<Project[]> {
	cachedProjects ??= fetchUserProjects(GITHUB_USERNAME, DEFAULT_PROJECT_LIMIT);
	const projects = await cachedProjects;
	return limit === undefined ? projects : projects.slice(0, limit);
}

export function formatStarCount(count: number): string {
	return compactNumber.format(count).toLowerCase();
}

async function fetchUserProjects(username: string, limit: number): Promise<Project[]> {
	const octokit = new Octokit({ auth: GITHUB_PERSONAL_ACCESS_TOKEN });

	try {
		const { data } = await octokit.repos.listForUser({
			username,
			type: 'owner',
			sort: 'updated',
			direction: 'desc',
			per_page: limit * 2
		});

		return data
			.filter((repo): repo is typeof repo & { description: string } => Boolean(repo.description))
			.slice(0, limit)
			.map((repo) => ({
				name: repo.name,
				description: repo.description,
				htmlUrl: repo.html_url,
				topics: repo.topics ?? [],
				stargazersCount: repo.stargazers_count ?? 0
			}));
	} catch (error) {
		console.error(`Failed to fetch repos for ${username}:`, error);
		return [];
	}
}
