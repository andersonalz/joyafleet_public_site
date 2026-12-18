import { GoogleTagManager } from '../../components/GoogleTagManager';
import type { Metadata } from 'next';
import '../../index.css';
import { SiteShell } from '../../components/SiteShell';
import { siteMetadataBase, siteIcons } from '../metadata';
import { getPublishedContent } from '../../content/published';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  metadataBase: siteMetadataBase,
  icons: siteIcons,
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
    <html lang="en" dir="ltr">
      <head><GoogleTagManager /></head>
      <body>
        <SiteShell navigation={navigation}>{children}</SiteShell>
      </body>
    </html>
  );
}
