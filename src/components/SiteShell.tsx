import type { ReactNode } from 'react';
import { CompanyDetails } from './CompanyDetails';
import { companyProfile } from '../content/company-profile';
import { Navbar } from './Navbar';
import { SiteShellRuntime } from './SiteShellRuntime';
import { ManagedNavigation } from './ManagedNavigation';
import type { ContentDocument, ContentLocale } from '../content/site-contract';
import { DEFAULT_NAVIGATION, navigationBrand } from '../content/navigation';

export function SiteShell({ children, navigation, locale = 'en' }: {
  children: ReactNode;
  navigation?: ContentDocument;
  locale?: ContentLocale;
}) {
  const company = companyProfile(navigation);
  return (
    <div className="relative min-h-screen w-full max-w-full overflow-x-hidden bg-transparent text-gray-900 font-sans m-0 p-0">
      <SiteShellRuntime />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-gray-900 focus:text-white focus:rounded-lg focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 font-semibold text-sm"
      >
        {locale === 'fa' ? 'رفتن به محتوای اصلی' : 'Skip to main content'}
      </a>
      {locale === 'fa' ? <Navbar locale={locale} navigation={navigation} /> : navigation
        ? <ManagedNavigation locale="en" items={navigation.navigation ?? DEFAULT_NAVIGATION.en} brand={navigationBrand('en', navigation)} />
        : <Navbar />}
      <main id="main-content" className="relative z-10 w-full max-w-full overflow-x-hidden m-0 p-0">
        {children}
      </main>
      {(company.legalName || company.address || company.phone || company.email) &&
        <footer className="bg-[#06172B] px-5 py-10 text-white sm:px-8">
          <div className="mx-auto max-w-7xl"><CompanyDetails profile={company} locale={locale} /></div>
        </footer>}
    </div>
  );
}
