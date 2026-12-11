import type { MetadataRoute } from 'next';
import { BLOG_POSTS } from '../content/blog';
import { RELEASE_UPDATES } from '../content/updates';
import { PRODUCT_SLUGS } from '../lib/products';
import { siteMetadataBase } from './metadata';

const canonicalStaticPaths = [
  '/',
  '/about',
  '/products',
  ...PRODUCT_SLUGS.map((slug) => `/products/${slug}`),
  '/solutions',
  '/security',
  '/blog',
  '/updates',
  '/contact',
  '/our-apps',
] as const;

function toUrl(path: string): string {
  return new URL(path, siteMetadataBase).toString();
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...canonicalStaticPaths.map((path) => ({
      url: toUrl(path),
      changeFrequency: 'monthly' as const,
      priority: path === '/' ? 1 : 0.8,
    })),
    ...BLOG_POSTS.map((post) => ({
      url: toUrl(`/blog/${post.slug}`),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...RELEASE_UPDATES.map((release) => ({
      url: toUrl(`/updates/${release.slug}`),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];
}
