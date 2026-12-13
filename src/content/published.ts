import { cache } from 'react';
import type { ContentKind, ContentLocale, PublishedContent } from './site-contract';

interface PublishedIndexEntry {
  path: string;
  kind: Exclude<ContentKind, 'menu'>;
  publishedAt: string;
}

const withdrawn = Symbol('withdrawn');

async function getPublished<T>(endpoint: string, search: Record<string, string>): Promise<T | null | typeof withdrawn> {
  const backend = process.env.JOYAFLEET_BACKEND_URL;
  if (!backend) return null;
  const url = new URL(endpoint, backend);
  url.search = new URLSearchParams(search).toString();
  const response = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(5_000) });
  if (response.status === 404) return null;
  if (response.status === 410) return withdrawn;
  if (!response.ok) throw new Error(`Content service returned ${response.status}`);
  return response.json() as Promise<T>;
}

// Combine repeated reads in the same server render while keeping publication changes visible on the next request.
export const getPublication = cache(async function getPublication(path: string, locale: ContentLocale) {
  const result = await getPublished<PublishedContent>('/public/content', { path, locale });
  return { content: result === withdrawn ? null : result, withdrawn: result === withdrawn };
});

export async function getPublishedContent(path: string, locale: ContentLocale) {
  return (await getPublication(path, locale)).content;
}

export async function getPublishedIndex(locale: ContentLocale) {
  const result = await getPublished<PublishedIndexEntry[]>('/public/content-index', { locale });
  return Array.isArray(result) ? result : [];
}

export async function getPublicationIndex(locale: ContentLocale, baseline: string[]) {
  const result = await getPublished<{ entries: PublishedIndexEntry[]; withdrawals: string[] }>(
    '/public/publication-index', { locale, baseline: baseline.join(',') },
  );
  return result && result !== withdrawn ? result : { entries: [], withdrawals: [] };
}
