import { getCollection, type CollectionEntry } from 'astro:content';
import { t, type Lang } from '../i18n/ui';

// Entry ids look like "fr/my-post"; the URL slug is the part after the language.
export const postLang = (p: CollectionEntry<'blog'>) => p.id.split('/')[0] as Lang;
export const postSlug = (p: CollectionEntry<'blog'>) => p.id.split('/').slice(1).join('/');

export async function getPosts(lang: Lang) {
  // Articles dated in the future stay hidden until a build on or after that day (daily rebuild).
  const now = Date.now();
  const all = await getCollection('blog', (p) => postLang(p) === lang && !p.data.draft && p.data.date.getTime() <= now);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

// Three articles to show under an article: the two closest topics (shared words in the slug,
// rare words count more), then the next one in the list, so every article gets at least one link.
export function relatedPosts(post: CollectionEntry<'blog'>, posts: CollectionEntry<'blog'>[], count = 3) {
  const slug = postSlug(post);
  const words = (p: CollectionEntry<'blog'>) => [...new Set(postSlug(p).split('-').filter((w) => w.length > 2))];
  const freq = new Map<string, number>();
  for (const p of posts) for (const w of words(p)) freq.set(w, (freq.get(w) ?? 0) + 1);
  const mine = new Set(words(post));
  const score = (p: CollectionEntry<'blog'>) =>
    words(p).reduce((n, w) => n + (mine.has(w) ? Math.log(posts.length / freq.get(w)!) : 0), 0);
  const next = posts[(posts.findIndex((p) => postSlug(p) === slug) + 1) % posts.length];
  const linked = (p: CollectionEntry<'blog'>) => (post.body ?? '').includes(`/blog/${postSlug(p)}/`);
  const close = posts
    .filter((p) => postSlug(p) !== slug && p !== next && !linked(p))
    .sort((a, b) => score(b) - score(a))
    .slice(0, count - 1);
  return [...close, next].filter((p) => postSlug(p) !== slug);
}

export const formatDate = (d: Date, lang: Lang) =>
  d.toLocaleDateString(t(lang).dateLocale, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
