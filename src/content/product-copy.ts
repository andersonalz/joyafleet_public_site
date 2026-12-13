import type { ContentDocument, ContentSection } from './site-contract';
import type { FieldAddress } from './visual-binding';

export function productText(section: ContentSection | undefined, document: ContentDocument, id: string, key: string) {
  const updated = section?.fields[key];
  if (typeof updated === 'string') return updated;
  return String(document.sections.find((item) => item.id === id)?.fields[key] ?? '');
}

export function productImage(section: ContentSection | undefined, document: ContentDocument, id: string, key: string) {
  const image = section?.images[key] ?? document.sections.find((item) => item.id === id)?.images[key];
  if (!image) throw new Error(`Missing product image fallback: ${id}/${key}`);
  return image;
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
): Record<string, T & { visualImage?: FieldAddress }> {
  return Object.fromEntries(Object.entries(defaults).map(([key, visual]) => {
    const slot = `visual-${key}`;
    const asset = section?.images[slot] ?? fallback?.images[slot];
    const copy = (field: 'title' | 'description' | 'alt') => {
      const value = section?.fields[`${slot}.${field}`];
      return typeof value === 'string' ? value : visual[field];
    };
    const owner = section ?? fallback;
    return [key, {
      ...visual,
      title: copy('title'),
      description: copy('description'),
      alt: section?.images[slot]?.alt ?? copy('alt'),
      imageUrl: asset?.src ?? visual.imageUrl,
      width: asset?.width ?? visual.width,
      height: asset?.height ?? visual.height,
      visualImage: owner ? { section: owner.id, key: slot } : undefined,
    } as T];
  }));
}
