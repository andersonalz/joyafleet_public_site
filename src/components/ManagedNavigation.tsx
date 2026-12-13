import Link from 'next/link';
import RouterLink from './RouterLink';
import { localizePath } from '../lib/locales';
import type { ContentLocale, ContentSection, MenuItem } from '../content/site-contract';
import { navigationBrand } from '../content/navigation';
import { PersianLanguageLink } from './PersianLanguageLink';

function NavigationLink({ item, preview, className }: { item: MenuItem; preview: boolean; className: string }) {
  return preview ? <span className={className}>{item.label}</span>
    : <RouterLink to={item.href} prefetch={false} className={className}>{item.label}</RouterLink>;
}

function NavigationItems({ items, preview, nested = false }: { items: MenuItem[]; preview: boolean; nested?: boolean }) {
  return (
    <ul className={nested ? 'grid gap-2' : 'flex flex-wrap items-center gap-x-4 gap-y-2'}>
      {items.map((item) => (
        <li key={item.id} className="relative">
          {item.children?.length ? (
            <details className="group">
              <summary className="cursor-pointer rounded-md px-2 py-1 hover:underline">{item.label}</summary>
              <div className="z-50 mt-2 min-w-52 rounded-xl border border-slate-200 bg-white p-3 text-slate-900 shadow-lg sm:absolute sm:start-0">
                <NavigationLink item={item} preview={preview} className="mb-2 block border-b border-slate-200 pb-2 font-semibold" />
                <NavigationItems items={item.children} preview={preview} nested />
              </div>
            </details>
          ) : <NavigationLink item={item} preview={preview} className="block rounded-md px-2 py-1 hover:underline" />}
        </li>
      ))}
    </ul>
  );
}

export function ManagedNavigation({ items, locale, brand = navigationBrand(locale), preview = false }: {
  items: MenuItem[];
  locale: ContentLocale;
  brand?: ContentSection;
  preview?: boolean;
}) {
  const isEnglish = locale === 'en';
  const text = typeof brand.fields.label === 'string' ? brand.fields.label : (isEnglish ? 'JoyaFleet' : 'جویا فلیت');
  const logo = brand.images.logo;
  const logoContent = logo ? (
    <img src={logo.src} alt={logo.alt} width={logo.width} height={logo.height}
      decoding="async" className="h-9 w-auto max-w-36 object-contain" />
  ) : null;
  return (
    <header lang={locale} dir={isEnglish ? 'ltr' : 'rtl'} className={
      isEnglish
        ? `${preview ? 'relative' : 'absolute inset-x-0 top-0'} z-40 border-b border-blue-900 bg-[#071B33] text-white`
        : 'relative z-40 border-b border-slate-200 bg-white text-slate-950'
    }>
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        {brand.visible && (preview
          ? <span className="flex items-center gap-2 text-xl font-bold">{logoContent}{text}</span>
          : <Link href={localizePath('/', locale)} prefetch={false} className="flex items-center gap-2 text-xl font-bold">
            {logoContent}{text}
          </Link>)}
        <nav aria-label={isEnglish ? 'Main navigation' : 'منوی اصلی'} className="text-sm font-semibold">
          <NavigationItems items={items} preview={preview} />
        </nav>
        {isEnglish && !preview && <PersianLanguageLink className="text-sm font-semibold hover:underline" />}
      </div>
    </header>
  );
}
