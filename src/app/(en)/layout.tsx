import type { Metadata } from 'next';
import '../../index.css';
import { SiteShell } from '../../components/SiteShell';
import { siteMetadataBase } from '../metadata';
import { OrganizationStructuredData } from '../../components/StructuredData';
import { DEFAULT_LOCALE, getLocaleDirection } from '../../lib/locales';
import { getPublishedContent } from '../../content/published';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  metadataBase: siteMetadataBase,
  title: {
    default: 'JoyaFleet | Cloud-Based Flight Management Software',
    template: '%s | JoyaFleet',
  },
  description: 'JoyaFleet provides cloud-based Flight Management Software products for connected aviation operations.',
};

export default async function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  const navigation = (await getPublishedContent('/navigation', 'en'))?.document;
  return (
    <html lang={DEFAULT_LOCALE} dir={getLocaleDirection(DEFAULT_LOCALE)}>
      <body>
        <OrganizationStructuredData siteUrl={siteMetadataBase} />
        <SiteShell navigation={navigation}>{children}</SiteShell>
      </body>
    </html>
  );
}
