import { getCollection, type CollectionEntry } from 'astro:content';

export type Article = CollectionEntry<'journal'>;

/** Published articles, newest first. Drafts are included only in local development. */
export async function getArticles(): Promise<Article[]> {
  const all = await getCollection('journal', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function formatArticleDate(date: Date): string {
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(date);
}

export function readingTime(body: string | undefined): string {
  const words = body ? body.trim().split(/\s+/).length : 0;
  return `${Math.max(1, Math.round(words / 220))} min read`;
}
