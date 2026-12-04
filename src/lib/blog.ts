import { getCollection, type CollectionEntry } from 'astro:content';
import { localePath, type Locale } from './locale';

export type Post = CollectionEntry<'blog'>;

export const postLocale = (post: Post) => post.id.split('/')[0] as Locale;
export const postSlug = (post: Post) => post.id.split('/').slice(1).join('/');
export const postPath = (post: Post) => localePath(postLocale(post), `blog/${postSlug(post)}/`);

export async function getPosts(locale: Locale): Promise<Post[]> {
  const posts = await getCollection('blog', (post) => postLocale(post) === locale);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function readingMinutes(post: Post): number {
  const words = (post.body ?? '').trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function formatDate(date: Date, locale: Locale): string {
  return date.toLocaleDateString(locale === 'ru' ? 'ru-RU' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}
