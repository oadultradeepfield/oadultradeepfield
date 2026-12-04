import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPostUrl, getSortedPosts } from '@src/lib/posts';
import { SITE_DESCRIPTION, SITE_TITLE } from '@src/lib/site';

export async function GET(context: APIContext): Promise<Response> {
	const posts = await getSortedPosts();
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site ?? '',
		items: posts.map((post) => ({
			...post.data,
			link: getPostUrl(post)
		}))
	});
}
