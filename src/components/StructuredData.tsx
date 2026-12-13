import type { ContentDocument, ContentLocale } from '../content/site-contract';
import type { CompanyProfile } from '../content/company-profile';
import type { ArticleAuthor } from '../content/article-author';
import { localizePath } from '../lib/locales';
import { siteMetadataBase } from '../app/metadata';

type JsonLd = Record<string, unknown>;
const context = { '@context': 'https://schema.org' };

export function StructuredData({ value }: { value: JsonLd }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(value).replace(/</g, '\\u003c') }} />;
}

export function PageStructuredData({ document, path, locale, company, author }: {
  document: Pick<ContentDocument, 'title' | 'description'> & Partial<Pick<ContentDocument, 'sections'>>;
  path: string;
  locale: ContentLocale;
  company?: CompanyProfile;
  author?: ArticleAuthor;
}) {
  const fa = locale === 'fa';
  const url = (logicalPath: string) => new URL(localizePath(logicalPath, locale), siteMetadataBase).toString();
  const actual = url(path);
  const publisher = {
    '@type': 'Organization',
    '@id': new URL('/#organization', siteMetadataBase).toString(),
    name: company?.legalName || 'JoyaFleet',
    url: siteMetadataBase.toString(),
    logo: new URL('/logo/logo-312.webp', siteMetadataBase).toString(),
  };
  if (path === '/') {
    return <StructuredData value={{
      ...context, ...publisher, telephone: company?.phone || undefined, email: company?.email || undefined,
      address: company?.address || undefined,
    }} />;
  }

  const graph: JsonLd[] = [];
  if (path === '/products') {
    graph.push({
      '@type': 'SoftwareApplication', name: 'JoyaFleet', url: actual, applicationCategory: 'BusinessApplication',
      description: document.description, inLanguage: locale, publisher,
      image: new URL('/social/products.jpg', siteMetadataBase).toString(),
    });
  }
  if (author) {
    const visible = document.sections?.filter(section => section.visible) ?? [];
    const date = visible.find(section => section.id === 'article-details')?.fields.date;
    const parsedDate = typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date) ? new Date(date) : undefined;
    const datePublished = parsedDate && Number.isFinite(parsedDate.getTime()) && parsedDate.toISOString().slice(0, 10) === date ? date : undefined;
    const image = visible.filter(section => section.id !== 'article-details').flatMap(section => Object.values(section.images))
      .find(asset => URL.canParse(asset.src, siteMetadataBase) && /^(?:\/(?!\/)|https:\/\/)/i.test(asset.src));
    graph.push({
      '@type': 'BlogPosting', url: actual, mainEntityOfPage: { '@type': 'WebPage', '@id': actual }, headline: document.title,
      datePublished, image: image ? new URL(image.src, siteMetadataBase).toString() : undefined,
      description: document.description, inLanguage: locale, publisher,
      author: { '@type': author.verified ? 'Person' : 'Organization', name: author.name, url: author.profileUrl },
    });
  }

  const parent = path.startsWith('/products/') ? { path: '/products', name: fa ? 'محصولات' : 'Products' }
    : path.startsWith('/blog/') ? { path: '/blog', name: fa ? 'بلاگ' : 'Blog' }
    : path.startsWith('/updates/') ? { path: '/updates', name: fa ? 'به‌روزرسانی‌ها' : 'Updates' }
    : undefined;
  const breadcrumbs = [
    { path: '/', name: fa ? 'خانه' : 'Home' },
    ...(parent ? [parent] : []),
    { path, name: document.title },
  ];
  graph.push({
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem', position: index + 1, name: crumb.name, item: url(crumb.path),
    })),
  });

  return <StructuredData value={{ ...context, '@graph': graph }} />;
}
