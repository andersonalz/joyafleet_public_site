import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '../../index.css';
import { getPublishedContent } from '../../content/published';
import { siteMetadataBase } from '../metadata';
import { SiteShell } from '../../components/SiteShell';
import { PersianLinks } from '../../components/LinkLocale';

export const metadata: Metadata = { metadataBase: siteMetadataBase };

export default async function PersianLayout({ children }: { children: ReactNode }) {
  const navigation = (await getPublishedContent('/navigation', 'fa'))?.document;
  return (
    <html lang="fa" dir="rtl">
      <body>
        <SiteShell locale="fa" navigation={navigation}><PersianLinks>{children}</PersianLinks></SiteShell>
      </body>
    </html>
  );
}
