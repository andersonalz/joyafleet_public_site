import type { MetadataRoute } from 'next';
import { BLOG_POSTS } from '../../content/blog';
import { RELEASE_UPDATES } from '../../content/updates';
import { RELEASE_PAGE_PATHS } from '../../content/release-pages';
import { isCustomPagePath } from '../../content/custom-page';
import { SITE_PAGE_PATHS } from '../../content/site-contract';
import { PERSIAN_PAGES } from '../../content/persian';
import { getPublicationIndex } from '../../content/published';
import { localizePath } from '../../lib/locales';
import { siteMetadataBase } from '../metadata';

export const dynamic = 'force-dynamic';

function toUrl(path: string): string {
  return new URL(path, siteMetadataBase).toString();
}

async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const legacy = BLOG_POSTS.map(({ slug }) => `/blog/${slug}`);
  const persianPaths = Object.keys(PERSIAN_PAGES);
  const [en, fa] = await Promise.all([
    getPublicationIndex('en', [...SITE_PAGE_PATHS, ...RELEASE_PAGE_PATHS, ...legacy]),
    getPublicationIndex('fa', persianPaths),
  ]);
  const withdrawnEnglishPages = new Set(en.withdrawals);
  const withdrawnPersianPages = new Set(fa.withdrawals);
  const persianBaseline = persianPaths.filter((path) => !withdrawnPersianPages.has(path));
  const baseline: MetadataRoute.Sitemap = [
    ...SITE_PAGE_PATHS.filter((path) => !withdrawnEnglishPages.has(path)).map((path) => ({
      url: toUrl(localizePath(path, 'en')),
      changeFrequency: 'monthly' as const,
      priority: path === '/' ? 1 : 0.8,
    })),
    ...legacy.filter((path) => !withdrawnEnglishPages.has(path)).map((path) => ({
      url: toUrl(localizePath(path, 'en')),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...RELEASE_UPDATES.filter(({ slug }) => !withdrawnEnglishPages.has(`/updates/${slug}`)).map((release) => ({
      url: toUrl(localizePath(`/updates/${release.slug}`, 'en')),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];
  const entries = new Map(baseline.map((entry) => [entry.url, entry]));
  for (const [locale, records] of [['en', en.entries], ['fa', fa.entries]] as const) {
    for (const record of records) {
      const url = toUrl(localizePath(record.path, locale));
      if (locale === 'en' && record.kind !== 'article' && !isCustomPagePath(record.path) && !entries.has(url)) continue;
      entries.set(url, { url, lastModified: record.publishedAt });
    }
  }
  for (const path of persianBaseline) {
    const url = toUrl(localizePath(path, 'fa'));
    if (!entries.has(url)) entries.set(url, { url });
  }
  const translatedPaths = new Set([
    ...persianBaseline,
    ...fa.entries.filter((entry) => entry.kind === 'article' || isCustomPagePath(entry.path)).map((entry) => entry.path),
  ]);
  for (const path of translatedPaths) {
    const english = toUrl(localizePath(path, 'en'));
    const persian = toUrl(localizePath(path, 'fa'));
    if (!entries.has(english)) continue;
    const alternates = { languages: { en: english, fa: persian, 'x-default': persian } };
    entries.set(english, { ...entries.get(english), url: english, alternates });
    entries.set(persian, { ...entries.get(persian), url: persian, alternates });
  }
  return [...entries.values()];
}

function escapeXml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&apos;');
}

export async function GET() {
  const entries = await sitemap();
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<?xml-stylesheet type="text/css" href="/sitemap.css"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ];
  for (const { url, lastModified, changeFrequency, priority, alternates } of entries) {
    lines.push('  <url>', '    <loc>' + escapeXml(url) + '</loc>');
    if (lastModified) {
      const date = lastModified instanceof Date ? lastModified.toISOString() : lastModified;
      lines.push('    <lastmod>' + escapeXml(date) + '</lastmod>');
    }
    if (changeFrequency) lines.push('    <changefreq>' + changeFrequency + '</changefreq>');
    if (priority !== undefined) lines.push('    <priority>' + priority + '</priority>');

    // The sitemap schema places extension elements after the standard fields.
    for (const [locale, href] of Object.entries(alternates?.languages ?? {})) {
      if (!href) continue;
      lines.push('    <xhtml:link rel="alternate" hreflang="' + escapeXml(locale) +
        '" href="' + escapeXml(href.toString()) + '" />');
    }
    lines.push('  </url>');
  }
  lines.push('</urlset>', '');
  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=0, must-revalidate',
    },
  });
}
