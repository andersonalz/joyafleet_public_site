import { ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { HeroBackground } from './HeroBackground';
import Link from './RouterLink';

export function ProductHero({ breadcrumb, label, children, visual, locale = 'en' }: {
  breadcrumb: string;
  label: string;
  children: ReactNode;
  visual?: ReactNode;
  locale?: 'en' | 'fa';
}) {
  return (
    <section id="hero" className="relative isolate m-0 flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#071E3D] bg-gradient-to-b from-[#071E3D] via-[#0A2E5C] to-[#0D3B73] pt-24 pb-16 text-white sm:pt-28 sm:pb-20 md:pt-32">
      <HeroBackground />
      <div className="relative z-10 w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20">
        <nav aria-label={locale === 'fa' ? 'مسیر صفحه' : 'Breadcrumb'} className="mb-8 inline-flex items-center gap-2 rounded-lg border border-[#38BDF8]/30 bg-[#1267E5]/20 px-4 py-1.5 font-mono text-xs font-semibold tracking-wider text-blue-200 uppercase shadow-2xs backdrop-blur-md">
          <Link to="/products" className="rounded transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:outline-none">{breadcrumb}</Link>
          <ChevronRight size={10} aria-hidden="true" className="text-blue-300 rtl:rotate-180" />
          <span className="font-bold text-[#38BDF8]" aria-current="page">{label}</span>
        </nav>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className={`flex flex-col items-start rounded-3xl border border-white/80 bg-white/95 p-6 text-start text-gray-900 shadow-2xl shadow-[#071E3D]/40 backdrop-blur-2xl sm:p-10 lg:p-12 ${visual ? 'lg:col-span-7' : 'lg:col-span-9'}`}>
            {children}
          </div>
          {visual && <div className="w-full lg:col-span-5">{visual}</div>}
        </div>
      </div>
    </section>
  );
}
