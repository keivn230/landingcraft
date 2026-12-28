import scraped from './scraped.json';

export interface ContentBlock {
  type: 'h2' | 'h3' | 'h4' | 'p' | 'li' | 'img';
  text?: string;
  src?: string;
  alt?: string;
}

export interface ProductCategory {
  slug: string;
  title: string;
  h1: string;
  blocks: ContentBlock[];
  image: string;
}

export interface Article {
  slug: string;
  title: string;
  h1: string;
  date: string;
  blocks: ContentBlock[];
  image: string;
  excerpt: string;
}

function firstImage(blocks: ContentBlock[]): string {
  const img = blocks.find((b) => b.type === 'img' && b.src);
  return img?.src ?? '/uploads/Plogo.webp';
}

function firstExcerpt(blocks: ContentBlock[], max = 170): string {
  const p = blocks.find((b) => b.type === 'p' && b.text && b.text.length > 40);
  if (!p?.text) return '';
  const clean = p.text.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  return clean.length > max ? clean.slice(0, max).replace(/\s+\S*$/, '') + '…' : clean;
}

export const productCategories: ProductCategory[] = scraped.categories.map((c) => ({
  slug: c.slug,
  title: c.title,
  h1: c.h1,
  blocks: c.blocks as ContentBlock[],
  image: firstImage(c.blocks as ContentBlock[]),
}));

export const articles: Article[] = scraped.posts.map((p) => ({
  slug: p.slug,
  title: (p.listTitle ?? p.title).replace(/\s*\|\s*Poseidon Boat\s*$/, ''),
  h1: p.h1,
  date: p.date,
  blocks: p.blocks as ContentBlock[],
  image: p.cardImage ?? firstImage(p.blocks as ContentBlock[]),
  excerpt: firstExcerpt(p.blocks as ContentBlock[]),
}));

export const articlesBySlug = new Map(articles.map((a) => [a.slug, a]));
