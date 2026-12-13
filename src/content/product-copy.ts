import { bundledScreenshot } from './screenshots';
import type { ContentDocument, ContentLocale, ContentSection } from './site-contract';
import type { FieldAddress } from './visual-binding';

export function productText(section: ContentSection | undefined, document: ContentDocument, id: string, key: string) {
  const updated = section?.fields[key];
  if (typeof updated === 'string') return updated;
  return String(document.sections.find((item) => item.id === id)?.fields[key] ?? '');
}

export function productImage(section: ContentSection | undefined, document: ContentDocument, id: string, key: string, locale: ContentLocale) {
  const fallback = document.sections.find(item => item.id === id)?.images[key];
  const image = section?.images[key] ?? fallback;
  if (!image) throw new Error('Missing product image fallback: ' + id + '/' + key);
  return bundledScreenshot(image, locale, image.alt === fallback?.alt);
}

interface ProductVisualAsset {
  visualImage?: FieldAddress;
  title: string;
  description?: string;
  alt: string;
  imageUrl?: string;
  width?: number;
  height?: number;
}

export function productVisuals<T extends ProductVisualAsset>(
  defaults: Record<string, T>,
  section: ContentSection | undefined,
  fallback: ContentSection | undefined,
  locale: ContentLocale,
): Record<string, T & { visualImage?: FieldAddress }> {
  return Object.fromEntries(Object.entries(defaults).map(([key, visual]) => {
    const slot = 'visual-' + key;
    const asset = section?.images[slot] ?? fallback?.images[slot];
    const copy = (field: 'title' | 'description' | 'alt') => {
      const value = section?.fields[slot + '.' + field];
      return typeof value === 'string' ? value : visual[field];
    };
    const owner = section ?? fallback;
    const src = asset?.src ?? visual.imageUrl;
    const alt = asset?.alt ?? copy('alt') ?? visual.alt;
    const image = src ? bundledScreenshot({
      src, alt, width: asset?.width ?? visual.width ?? 1200, height: asset?.height ?? visual.height ?? 750,
    }, locale, alt === fallback?.images[slot]?.alt || alt === visual.alt) : undefined;
    const isPlaceholder = /reserved for|placeholder|رزرو شده|رزروشده/i.test(alt);
    return [key, {
      ...visual,
      title: copy('title'),
      description: copy('description'),
      alt: image?.alt ?? (isPlaceholder ? copy('description') || copy('title') : alt),
      imageUrl: image?.src,
      width: image?.width,
      height: image?.height,
      visualImage: owner ? { section: owner.id, key: slot } : undefined,
    } as T];
  }));
}
