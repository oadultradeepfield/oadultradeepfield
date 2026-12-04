import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogPost = CollectionEntry<'blog'>;

export interface PostCover {
	readonly src: string;
	readonly width: number;
	readonly height: number;
}

const WORDS_PER_MINUTE = 230;
const FALLBACK_COVER: PostCover = { src: '/art/cover-fallback.png', width: 1920, height: 960 };

export async function getSortedPosts(): Promise<BlogPost[]> {
	const posts = await getCollection('blog');
	return posts.toSorted((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function getPostUrl(post: BlogPost): string {
	return `/${post.id}/`;
}

export function getPostCover(post: BlogPost): PostCover {
	const { coverImage } = post.data;
	return coverImage ? { src: coverImage.src, width: coverImage.width, height: coverImage.height } : FALLBACK_COVER;
}

export function getReadingMinutes(body: string | undefined): number {
	const wordCount = (body ?? '').split(/\s+/).filter((word) => word !== '').length;
	return Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE));
}

export function getUniqueTags(posts: readonly BlogPost[]): string[] {
	return [...new Set(posts.flatMap((post) => post.data.tags ?? []))].toSorted();
}

export function groupPostsByYear(posts: readonly BlogPost[]): Map<number, BlogPost[]> {
	return Map.groupBy(posts, (post) => post.data.pubDate.getUTCFullYear());
}
