import { PRODUCT_SLUGS } from '../lib/products';
import type { ContentDocument, ContentLocale, ContentSection, MenuItem } from './site-contract';

const productLabels = {
  en: ['Flight Scheduling', 'Operations & Dispatch', 'Crew Management & FTL', 'Fleet & Maintenance', 'Reporting & Analytics', 'Integrations'],
  fa: ['برنامه‌ریزی پرواز', 'عملیات و دیسپچ', 'مدیریت خدمه', 'نگهداری ناوگان', 'گزارش‌گیری و تحلیل', 'یکپارچه‌سازی'],
};

export const DEFAULT_NAVIGATION: Record<ContentLocale, MenuItem[]> = {
  en: [
    { id: 'products', label: 'Products', href: '/products', children: [
      { id: 'overview', label: 'Products Overview', href: '/products' },
      ...PRODUCT_SLUGS.map((slug, index) => ({ id: slug, label: productLabels.en[index], href: `/products/${slug}` })),
      { id: 'crew-app', label: 'Mobile Crew App', href: '/our-apps' },
    ] },
    { id: 'solutions', label: 'Solutions', href: '/solutions' },
    { id: 'security', label: 'Security', href: '/security' },
    { id: 'mobile', label: 'Mobile App', href: '/our-apps' },
    { id: 'blog', label: 'Blog', href: '/blog' },
    { id: 'about', label: 'About', href: '/about' },
    { id: 'contact', label: 'Contact', href: '/contact' },
    { id: 'updates', label: 'Updates', href: '/updates' },
    { id: 'demo', label: 'Request a Demo', href: '/contact?intent=demo' },
  ],
  fa: [
    { id: 'products', label: 'محصولات', href: '/fa/products', children: [
      { id: 'overview', label: 'معرفی محصولات', href: '/fa/products' },
      ...PRODUCT_SLUGS.map((slug, index) => ({
      id: slug, label: productLabels.fa[index], href: `/fa/products/${slug}`,
    })), { id: 'crew-app', label: 'اپلیکیشن خدمه', href: '/fa/our-apps' },
    ] },
    { id: 'solutions', label: 'راهکارها', href: '/fa/solutions' },
    { id: 'security', label: 'امنیت', href: '/fa/security' },
    { id: 'mobile', label: 'اپلیکیشن', href: '/fa/our-apps' },
    { id: 'blog', label: 'بلاگ', href: '/fa/blog' },
    { id: 'about', label: 'درباره ما', href: '/fa/about' },
    { id: 'contact', label: 'تماس', href: '/fa/contact' },
    { id: 'updates', label: 'به‌روزرسانی‌ها', href: '/fa/updates' },
    { id: 'demo', label: 'درخواست دمو', href: '/fa/contact?intent=demo' },
  ],
};

export function navigationBrand(locale: ContentLocale, document?: ContentDocument): ContentSection {
  const saved = document?.sections.find((section) => section.id === 'brand');
  if (saved) return saved;
  return {
    id: 'brand',
    visible: true,
    fields: { label: locale === 'fa' ? 'جویا فلیت' : 'JoyaFleet' },
    images: { logo: { src: '/logo/logo-104.webp', alt: '', width: 104, height: 36 } },
  };
}
