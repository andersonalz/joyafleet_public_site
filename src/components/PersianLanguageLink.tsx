'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

export function PersianLanguageLink({ className, onClick, locale = 'en' }: {
  className?: string;
  onClick?: () => void;
  locale?: 'en' | 'fa';
}) {
  const pathname = usePathname() ?? '/';
  const [alternate, setAlternate] = useState<{ path: string; href: string | null } | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const query = new URLSearchParams({ path: pathname, locale });
    void fetch(`/api/language-alternate?${query}`, { signal: controller.signal })
      .then(async (response) => response.ok ? response.json() as Promise<{ href: string | null }> : null)
      .then((result) => {
        if (result && !controller.signal.aborted) setAlternate({ path: pathname, href: result.href });
      })
      .catch(() => undefined);
    return () => controller.abort();
  }, [pathname, locale]);

  if (alternate?.path !== pathname || !alternate.href) return null;
  return (
    <Link href={alternate.href} hrefLang={locale === 'fa' ? 'en' : 'fa'} lang={locale === 'fa' ? 'en' : 'fa'}
      prefetch={false} onClick={onClick} className={className}>
      {locale === 'fa' ? 'English' : 'فارسی'}
    </Link>
  );
}
