export interface NavItem {
	readonly href: string;
	readonly label: string;
}

export const SITE_TITLE = 'oadultradeepfield';
export const SITE_TAGLINE = 'Phanuphat Srisukhawasu';
export const SITE_AUTHOR = 'Phanuphat Srisukhawasu';
export const SITE_DOMAIN = 'phanuphats.com';
export const SITE_DESCRIPTION =
	"On this site, I share my mini pet projects and cool findings I've encountered along my learning and building journeys.";

export const GITHUB_USERNAME = 'oadultradeepfield';
export const GITHUB_URL = `https://github.com/${GITHUB_USERNAME}`;

export const PAGE_ART = {
	home: '/art/home.png',
	posts: '/art/posts.png',
	projects: '/art/projects.png'
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
	{ href: '/', label: 'Home' },
	{ href: '/posts/', label: 'Posts' },
	{ href: '/projects/', label: 'Projects' }
];

export function getActiveSection(pathname: string): string | undefined {
	if (pathname === '/') return '/';
	if (pathname.startsWith('/projects')) return '/projects/';
	if (pathname.startsWith('/404')) return undefined;
	return '/posts/';
}
