import type { ContentDocument, ContentSection } from './site-contract';
import { visualFields, type FieldAddresses } from './visual-binding';

function visitCopy(value: unknown, key: string, text: (value: string, key: string) => string): unknown {
  if (typeof value === 'string') return text(value, key);
  if (Array.isArray(value)) return value.map((item, index) => visitCopy(item, `${key}.${index + 1}`, text));
  if (value === null || typeof value !== 'object') return value;
  return Object.fromEntries(Object.entries(value).map(([field, item]) => [
    field, ['id', 'path', 'ctaPath'].includes(field) ? item : visitCopy(item, `${key}.${field}`, text),
  ]));
}

export function editableFields(value: unknown, key: string): Record<string, string> {
  const fields: Record<string, string> = {};
  visitCopy(value, key, (original, field) => {
    fields[field] = original;
    return original;
  });
  return fields;
}

export function editableCopy<T>(value: T, key: string, section?: ContentSection): T {
  if (!section) return value;
  const sectionId = section.id;
  const fields = section.fields;
  function localize(original: unknown, path: string): unknown {
    if (typeof original === 'string') {
      const updated = fields[path];
      return typeof updated === 'string' ? updated : original;
    }
    if (Array.isArray(original)) return original.map((item, index) => localize(item, `${path}.${index + 1}`));
    if (!original || typeof original !== 'object') return original;
    const addresses: FieldAddresses = {};
    const copy = Object.fromEntries(Object.entries(original).map(([field, item]) => {
      if (['id', 'path', 'ctaPath'].includes(field)) return [field, item];
      const address = `${path}.${field}`;
      if (typeof item === 'string') addresses[field] = [sectionId, address];
      if (Array.isArray(item)) item.forEach((value, index) => {
        if (typeof value === 'string') addresses[`${field}.${index}`] = [sectionId, `${address}.${index + 1}`];
      });
      return [field, localize(item, address)];
    }));
    return { ...copy, ...visualFields(addresses) };
  }
  return localize(value, key) as T;
}

export function withPageDefaults(fallback: ContentDocument, draft?: ContentDocument): ContentDocument {
  if (!draft) return fallback;
  const baseline = new Map(fallback.sections.map((section) => [section.id, section]));
  const sections = draft.sections.map((section) => {
    const defaults = baseline.get(section.id);
    baseline.delete(section.id);
    return {
      ...section,
      fields: { ...defaults?.fields, ...section.fields },
      images: { ...defaults?.images, ...section.images },
    };
  });
  return { ...draft, sections: [...sections, ...baseline.values()] };
}
