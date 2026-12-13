'use client';

import NextLink, { type LinkProps } from 'next/link';
import { useContext, type AnchorHTMLAttributes } from 'react';
import { LinkLocale } from './LinkLocale';
import { localizedNavigationHref } from '../lib/locales';

type RouterLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> &
  Omit<LinkProps, 'href'> & {
    to: LinkProps['href'];
  };

/**
 * Keeps the existing link markup intact while delegating navigation to Next.js.
 */
export default function RouterLink({ to, ...props }: RouterLinkProps) {
  const locale = useContext(LinkLocale);
  return <NextLink href={typeof to === 'string' ? localizedNavigationHref(to, locale) : to} {...props} />;
}
