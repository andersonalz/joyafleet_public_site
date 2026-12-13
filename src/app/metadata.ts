import type { Metadata } from 'next';
import { getPublication } from '../content/published';
import { PERSIAN_PAGES } from '../content/persian';
import { localeAlternates, localizePath, type Locale } from '../lib/locales';

const primarySiteUrl = 'https://joyafleet.com';

function resolveSiteUrl(): string {
  const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!configuredSiteUrl) return primarySiteUrl;

  try {
    const configuredUrl = new URL(configuredSiteUrl);
    return configuredUrl.hostname === new URL(primarySiteUrl).hostname
      ? configuredUrl.toString()
      : primarySiteUrl;
  } catch {
    return primarySiteUrl;
  }
}

export const siteMetadataBase = new URL(resolveSiteUrl());

export const siteIcons: Metadata['icons'] = {
  icon: { url: '/favicon.ico', sizes: '48x48' },
  apple: { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
};

export function createPageMetadata({
  title,
  description,
  path,
  openGraphTitle = title,
  openGraphDescription = description,
  openGraphType = 'website',
  openGraphImage,
  locale = 'en',
  availableLocales = [locale],
}: {
  title: string;
  description: string;
  path: string;
  openGraphTitle?: string;
  openGraphDescription?: string;
  openGraphType?: 'article' | 'website';
  openGraphImage?: string;
  locale?: Locale;
  availableLocales?: readonly Locale[];
}): Metadata {
  const asset = openGraphImage ?? (path === '/' ? '/social/home.jpg' : path === '/products' ? '/social/products.jpg' : undefined);
  const image = asset ? new URL(asset, siteMetadataBase).toString() : undefined;
  const localizedPath = localizePath(path, locale);
  const alternates = availableLocales.length > 1
    ? {
        canonical: localizedPath,
        languages: { ...localeAlternates(path, availableLocales), 'x-default': localizePath(path, availableLocales.includes('fa') ? 'fa' : locale) },
      }
    : { canonical: localizedPath };

  return {
    title: { absolute: title },
    description,
    alternates,
    openGraph: {
      type: openGraphType,
      url: localizedPath,
      title: openGraphTitle,
      description: openGraphDescription,
      siteName: 'JoyaFleet',
      locale,
      images: image ? [{ url: image, ...(openGraphImage ? {} : { width: 1200, height: 630 }), alt: openGraphTitle }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: openGraphTitle,
      description: openGraphDescription,
      images: image ? [image] : undefined,
    },
  };
}

export async function createManagedPageMetadata(options: Parameters<typeof createPageMetadata>[0]) {
  const { path, locale = 'en' } = options;
  const otherLocale = locale === 'fa' ? 'en' : 'fa';
  const alternate = Object.hasOwn(PERSIAN_PAGES, path) && !(await getPublication(path, otherLocale)).withdrawn;
  return createPageMetadata({ ...options, availableLocales: alternate ? ['en', 'fa'] : [locale] });
}
