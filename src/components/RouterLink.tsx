'use client';

import NextLink, { type LinkProps } from 'next/link';
import { useContext, type AnchorHTMLAttributes } from 'react';
import { LinkLocale } from './LinkLocale';
import { localizePath } from '../lib/locales';

type RouterLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> &
  Omit<LinkProps, 'href'> & {
    to: LinkProps['href'];
  };

/**
 * Keeps the existing link markup intact while delegating navigation to Next.js.
 */
export default function RouterLink({ to, ...props }: RouterLinkProps) {
  const locale = useContext(LinkLocale);
  const localPage = typeof to === 'string' && /^\/(?:[?#]|$|(?:about|products|solutions|security|our-apps|blog|updates|contact|pages)(?:[/?#]|$))/.test(to);
  return <NextLink href={localPage && typeof to === 'string' ? localizePath(to, locale) : to} {...props} />;
}
