import type { ContentDocument, ContentSection } from './site-contract';

export const COMPANY_FIELDS = {
  legalName: 'نام رسمی شرکت',
  officeRelationship: 'نسبت دفتر لندن با تیم توسعه',
  address: 'نشانی قابل انتشار',
  phone: 'شماره تماس رسمی',
  email: 'ایمیل رسمی',
} as const;

export function companySection(document?: ContentDocument): ContentSection {
  return document?.sections.find(({ id }) => id === 'company-profile') ?? {
    id: 'company-profile', visible: false, fields: {}, images: {},
  };
}

export function companyProfile(document?: ContentDocument) {
  const section = companySection(document);
  const text = (key: keyof typeof COMPANY_FIELDS) => {
    const value = section.fields[key];
    return section.visible && typeof value === 'string' ? value.trim() : '';
  };
  const email = text('email');
  const phone = text('phone');
  return {
    legalName: text('legalName'),
    officeRelationship: text('officeRelationship'),
    address: text('address'),
    phone: /^\+?[0-9][0-9 ().-]{4,32}$/.test(phone) ? phone : '',
    email: /^[^\s@?&#:]+@[^\s@?&#:]+\.[^\s@?&#:]+$/.test(email) ? email : '',
  };
}

export type CompanyProfile = ReturnType<typeof companyProfile>;
