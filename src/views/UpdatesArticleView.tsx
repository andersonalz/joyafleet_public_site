/*
 * Copyright 2026 Joya Fleet
 * SPDX-License-Identifier: Apache-2.0
 */

import { visualField } from '../content/visual-binding';
import NextLink from 'next/link';
import Link from '../components/RouterLink';
import { HeroBackground } from '../components/HeroBackground';
import { UpdateShareAction } from '../components/UpdateShareAction';
import { Calendar, ExternalLink, ArrowLeft, CheckCircle2, Settings as SettingsIcon, UserCheck, CalendarRange, Layers, Terminal, ChevronRight } from 'lucide-react';
import { RELEASE_UPDATES, type UpdateRelease } from '../content/updates';

export function UpdatesArticleView({ slug, release, releases = RELEASE_UPDATES, alternate, locale = 'en' }: {
  slug: string;
  release?: UpdateRelease;
  releases?: UpdateRelease[];
  alternate?: string;
  locale?: 'en' | 'fa';
}) {
  const fa = locale === 'fa';
  const updateDetail = release ?? releases.find((update) => update.slug === slug || update.id === slug);
  const getSectionIcon = (key: string) => {
    switch (key.toUpperCase()) {
      case 'SETTINGS': return <SettingsIcon className="text-blue-500" size={20} />;
      case 'ADMIN': return <UserCheck className="text-amber-500" size={20} />;
      case 'SCHEDULE': return <CalendarRange className="text-emerald-500" size={20} />;
      default: return <Layers className="text-purple-500" size={20} />;
    }
  };
      if (!updateDetail) {
        return (
          <div className="w-full min-h-[70vh] flex flex-col items-center justify-center px-5 pt-32 pb-24 text-center pointer-events-auto">
            <div className="p-4 rounded-full bg-amber-500/10 text-amber-600 mb-4">
              <Terminal size={32} />
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-950 mb-3">
              {fa ? 'نسخه پیدا نشد' : 'Release Update Not Found'}
            </h1>
            <p className="text-sm sm:text-base text-gray-600 mb-8 max-w-md">
              {fa ? 'یادداشت انتشار نسخهٔ درخواستی پیدا نشد.' : 'The requested version release notes could not be found.'}
            </p>
            <Link
              to="/updates"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gray-950 text-white font-bold text-sm hover:bg-gray-800 transition-colors"
            >
              <ArrowLeft size={16} className="rtl:rotate-180" />
              <span>{fa ? 'بازگشت به همهٔ به‌روزرسانی‌ها' : 'Return to All System Updates'}</span>
            </Link>
          </div>
        );
      }

      const otherReleases = releases.filter(u => u.id !== updateDetail.id);

      return (
        <div className="w-full pointer-events-auto bg-transparent min-h-screen pt-28 sm:pt-36 pb-24 relative isolate">
          <HeroBackground />
          <div className="px-5 sm:px-8 max-w-5xl mx-auto w-full">

            {/* BACK BUTTON NAVIGATION */}
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <Link
                to="/updates"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-md border border-gray-200 text-gray-800 hover:text-gray-950 hover:bg-white text-xs sm:text-sm font-bold transition-all shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900"
              >
                <ArrowLeft size={16} />
                <span>{fa ? 'همهٔ به‌روزرسانی‌ها' : 'Back to All System Updates'}</span>
              </Link>
              {alternate && <NextLink href={alternate} hrefLang={fa ? 'en' : 'fa'} lang={fa ? 'en' : 'fa'} className="font-semibold text-blue-800 underline">{fa ? 'English' : 'فارسی'}</NextLink>}

              {/* EXTERNAL LINK TO JOYA WIKI */}
              <a
                href={updateDetail.wikiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-400/90 text-gray-950 font-extrabold text-xs sm:text-sm hover:bg-amber-300 transition-all shadow-xs"
              >
                <span>{fa ? 'مشاهده در جویاویکی' : 'View on JoyaWiki'}</span>
                <ExternalLink size={14} />
              </a>
            </div>

            {/* MAIN UPDATE CARD */}
            <article className="bg-white/90 backdrop-blur-2xl rounded-[32px] border border-gray-200/90 shadow-xl overflow-hidden mb-16">

              {/* HERO BANNER */}
              <div className="bg-gradient-to-br from-gray-950 via-gray-900 to-gray-850 text-white p-6 sm:p-12 lg:p-16 relative overflow-hidden">
                <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -left-20 -top-20 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-gray-300 mb-6">
                    <span className="bg-amber-400 text-gray-950 font-mono font-extrabold px-3 py-1 rounded-full text-xs">
                      {updateDetail.id}
                    </span>
                    {updateDetail.badge && (
                      <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-full uppercase tracking-wider text-[10px] font-bold">
                        {updateDetail.badge}
                      </span>
                    )}
                    <span className="flex items-center gap-1 text-gray-300 font-mono">
                      <Calendar size={14} />
                      {updateDetail.date}
                    </span>
                  </div>

                  <h1 {...visualField('$document', 'title')} className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-6 leading-tight">
                    {updateDetail.title}
                  </h1>

                  <p {...visualField('$document', 'description')} className="text-sm sm:text-lg text-gray-300 leading-relaxed mb-8">
                    {updateDetail.summary}
                  </p>

                  {/* ACTION BAR & EXTERNAL LINK */}
                  <div className="pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-6">
                    <div className="flex items-center gap-2 text-xs text-gray-400 font-mono">
                      <span>{fa ? 'مستندات رسمی انتشار' : 'Official Release Documentation'}</span>
                      <span>•</span>
                      <a
                        href="https://joyawiki.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-amber-300 underline underline-offset-4 hover:text-white flex items-center gap-1"
                      >
                        joyawiki.com <ExternalLink size={12} />
                      </a>
                    </div>

                    <UpdateShareAction locale={locale} />
                  </div>
                </div>
              </div>

              {/* MAIN SECTIONS BREAKDOWN (SETTINGS, ADMIN, SCHEDULE, ETC.) */}
              <div className="p-6 sm:p-12 lg:p-16 space-y-12">
                <div className="border-b border-gray-200 pb-4 mb-8">
                  <h2 className="text-xl sm:text-2xl font-extrabold text-gray-950 tracking-tight flex items-center gap-2">
                    <Terminal className="text-amber-500" size={24} />
                    <span>{fa ? 'تغییرات ماژول‌ها' : 'Module Functional Release Notes'}</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1">
                    {fa ? <>مرور تغییرات فنی نسخهٔ <bdi>{updateDetail.version}</bdi></> : <>Comprehensive technical overview of changes introduced in version {updateDetail.version}.</>}
                  </p>
                </div>

                {updateDetail.sections.map((section, idx) => (
                  <div key={section.sectionId ?? idx} id={section.sectionId} data-visual-section="" className="bg-gray-50/90 rounded-3xl p-6 sm:p-10 border border-gray-200/90 shadow-2xs">

                    {/* HEADER (SETTINGS / ADMIN / SCHEDULE) */}
                    <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gray-200">
                      <div className="p-2.5 rounded-2xl bg-white border border-gray-200 shadow-2xs">
                        {getSectionIcon(section.key)}
                      </div>
                      <div>
                        <span className="text-[10px] font-mono font-extrabold tracking-widest text-amber-600 uppercase block">
                          {fa ? 'بخش ماژول' : 'Module Release Section'}
                        </span>
                        <h3 {...(section.sectionId && visualField(section.sectionId, 'heading'))} className="text-xl sm:text-2xl font-extrabold text-gray-950 tracking-tight">
                          {section.title}
                        </h3>
                      </div>
                    </div>

                    {/* EXPLANATION PARAGRAPH */}
                    <p {...(section.sectionId && visualField(section.sectionId, 'body'))} className="text-sm sm:text-base text-gray-800 leading-relaxed font-sans font-medium mb-6">
                      {section.explanation}
                    </p>
                    {section.images?.map((image) => (
                      <img key={image.fieldKey ?? image.src} {...(section.sectionId && image.fieldKey && visualField(section.sectionId, image.fieldKey))} src={image.src} alt={image.alt} width={image.width} height={image.height}
                        loading="lazy" decoding="async" className="mb-6 h-auto max-w-full rounded-xl" />
                    ))}

                    {/* BULLET POINTS */}
                    <div className="space-y-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-gray-500 block">
                        {fa ? 'تغییرات و بهبودهای اصلی' : 'Key Highlights & Enhancements:'}
                      </span>
                      <ul {...(section.sectionId && visualField(section.sectionId, 'bulletPoints'))} className="grid grid-cols-1 gap-2.5">
                        {section.bulletPoints.map((bp, bpIdx) => (
                          <li key={bpIdx} className="flex items-start gap-3 bg-white p-3.5 rounded-2xl border border-gray-200/80 text-xs sm:text-sm text-gray-900 font-semibold shadow-2xs">
                            <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                            <span className="leading-relaxed">{bp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>
                ))}

                {/* EXTERNAL WIKI BANNER */}
                <div className="p-6 sm:p-8 rounded-3xl bg-gray-950 text-white border border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div>
                    <div className="flex items-center gap-2 text-amber-400 text-xs font-mono font-bold uppercase tracking-wider mb-2">
                      <ExternalLink size={14} />
                      <span>{fa ? 'مستندات جویاویکی' : 'JoyaWiki Documentation Integration'}</span>
                    </div>
                    <h4 className="text-lg font-bold text-white mb-1">
                      {fa ? 'به مشخصات API یا راهنمای مدیریت نیاز دارید؟' : 'Need technical API specs or step-by-step admin guides?'}
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-400">
                      {fa ? 'رابط‌های API، الگوهای یکپارچه‌سازی و راهنمای کاربران را در جویاویکی بخوانید.' : 'Access complete API endpoints, integration schemas, and user guide manuals on JoyaWiki.'}
                    </p>
                  </div>

                  <a
                    href={updateDetail.wikiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 rounded-full bg-amber-400 text-gray-950 font-extrabold text-xs sm:text-sm hover:bg-amber-300 transition-colors whitespace-nowrap shadow-md flex items-center gap-2"
                  >
                    <span>{fa ? 'رفتن به جویاویکی' : 'Open JoyaWiki'}</span>
                    <ExternalLink size={14} />
                  </a>
                </div>

              </div>
            </article>

            {/* OTHER RELEASES GRID */}
            {otherReleases.length > 0 && (
              <div>
                <h3 className="text-2xl font-extrabold text-gray-950 tracking-tight mb-8">
                  {fa ? 'یادداشت سایر نسخه‌ها' : 'Explore Other Version Updates'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {otherReleases.map((item) => (
                    <Link
                      key={item.id}
                      to={`/updates/${item.slug}`}
                      className="bg-white/80 backdrop-blur-md rounded-3xl p-6 border border-gray-200 hover:border-gray-950 hover:bg-white transition-all shadow-2xs flex flex-col justify-between group"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-gray-900 text-amber-400">
                            {item.id}
                          </span>
                          <span className="text-xs text-gray-500 font-mono">
                            {item.date}
                          </span>
                        </div>
                        <h4 className="text-base font-bold text-gray-950 group-hover:text-amber-600 transition-colors line-clamp-2 mb-2">
                          {item.title}
                        </h4>
                        <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed mb-4">
                          {item.summary}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-gray-900">
                        <span>{fa ? 'خواندن یادداشت نسخه' : 'View Version Notes'}</span>
                        <ChevronRight size={16} className="text-amber-600 transition-transform ltr:group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>
      );

}
