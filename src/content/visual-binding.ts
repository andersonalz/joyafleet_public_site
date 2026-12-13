export interface FieldAddress {
  section: string;
  key: string;
}

export function visualField(section: string, key: string) {
  return { 'data-visual-section-id': section, 'data-visual-field': key };
}

export function visualImageCopy(binding: ReturnType<typeof visualField> | undefined, field: 'title' | 'description') {
  return binding && visualField(binding['data-visual-section-id'], binding['data-visual-field'] + '.' + field);
}

export type FieldAddresses = Record<string, readonly [string, string]>;

export function visualFields(fields: FieldAddresses) {
  return { visualFields: fields };
}

export function visualMember(object: object, key: string) {
  const entry = (object as { visualFields?: FieldAddresses }).visualFields?.[key];
  return entry ? visualField(...entry) : undefined;
}

export function visualImage(object: object) {
  const address = (object as { visualImage?: FieldAddress }).visualImage;
  return address ? visualField(address.section, address.key) : undefined;
}
