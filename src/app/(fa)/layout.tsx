import { GoogleTagManager } from '../../components/GoogleTagManager';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '../../index.css';
import { getPublishedContent } from '../../content/published';
import { siteMetadataBase, siteIcons } from '../metadata';
import { SiteShell } from '../../components/SiteShell';
import { PersianLinks } from '../../components/LinkLocale';

export const metadata: Metadata = { metadataBase: siteMetadataBase, icons: siteIcons };

export default async function PersianLayout({ children }: { children: ReactNode }) {
  const navigation = (await getPublishedContent('/navigation', 'fa'))?.document;
  return (
    <html lang="fa" dir="rtl">
      <head><GoogleTagManager /></head>
      <body>
        <PersianLinks><SiteShell locale="fa" navigation={navigation}>{children}</SiteShell></PersianLinks>
      </body>
    </html>
  );
}
