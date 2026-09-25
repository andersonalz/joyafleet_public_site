import type { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { SiteShellRuntime } from './SiteShellRuntime';

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen w-full max-w-full overflow-x-hidden bg-transparent text-gray-900 font-sans m-0 p-0">
      <SiteShellRuntime />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-gray-900 focus:text-white focus:rounded-lg focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 font-semibold text-sm"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="relative z-10 w-full max-w-full overflow-x-hidden m-0 p-0">
        {children}
      </main>
    </div>
  );
}
