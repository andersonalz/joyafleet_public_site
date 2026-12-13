'use client';

import { createContext, type ReactNode } from 'react';
import type { ContentLocale } from '../content/site-contract';

export const LinkLocale = createContext<ContentLocale>('en');

export function PersianLinks({ children }: { children: ReactNode }) {
  return <LinkLocale.Provider value="fa">{children}</LinkLocale.Provider>;
}
