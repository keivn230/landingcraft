export const SITE_URL = 'https://poseidonlandingcraft.com';
export const DEFAULT_OG_IMAGE = '/uploads/poseidon-aluminum-landing-craft.webp';

export function absUrl(path: string): string {
  return new URL(path, SITE_URL).href;
}

/** Trim a meta description to a search-friendly length at a word boundary. */
export function clampDescription(text: string, max = 200): string {
  const clean = (text || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,.;:–—-]+$/, '') + '…';
}
