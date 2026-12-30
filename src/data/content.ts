// @ts-ignore — generated collection module (no type declarations)
import blogRows from './blog.js';

export interface Article {
  slug: string;
  title: string;
  h1: string;
  date: string;
  image: string;
}

/**
 * Blog cards for the blogs index, read from the Blog collection
 * (src/entries/blog), newest first — the same rows the entry pages use.
 */
export const articles: Article[] = (blogRows as any[])
  .map((row) => ({
    slug: String(row.slug ?? ''),
    title: String(row.title ?? '').replace(/\s*\|\s*Poseidon Boat\s*$/, ''),
    h1: String(row.h1 ?? ''),
    date: String(row.date ?? ''),
    image: String(row.image ?? ''),
  }))
  .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
