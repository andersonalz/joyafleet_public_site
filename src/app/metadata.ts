import type { Metadata } from 'next';
import { getPublication } from '../content/published';
import { PERSIAN_PAGES } from '../content/persian';
import { DEFAULT_LOCALE, localeAlternates, localizePath, type Locale } from '../lib/locales';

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

export function createPageMetadata({
  title,
  description,
  path,
  openGraphTitle = title,
  openGraphDescription = description,
  openGraphType = 'website',
  openGraphImage,
  locale = DEFAULT_LOCALE,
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
  const localizedPath = localizePath(path, locale);
  const alternates = availableLocales.length > 1
    ? {
        canonical: localizedPath,
        languages: { ...localeAlternates(path, availableLocales), 'x-default': localizePath(path) },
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
      images: openGraphImage ? [openGraphImage] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: openGraphTitle,
      description: openGraphDescription,
      images: openGraphImage ? [openGraphImage] : undefined,
    },
  };
}

export async function createManagedPageMetadata(options: Parameters<typeof createPageMetadata>[0]) {
  const { path, locale = DEFAULT_LOCALE } = options;
  const otherLocale = locale === 'fa' ? 'en' : 'fa';
  const alternate = Object.hasOwn(PERSIAN_PAGES, path) && !(await getPublication(path, otherLocale)).withdrawn;
  return createPageMetadata({ ...options, availableLocales: alternate ? ['en', 'fa'] : [locale] });
}
