import { AuthorInitials } from '../components/AuthorInitials';
/*
 * Copyright 2026 Joya Fleet
 * SPDX-License-Identifier: Apache-2.0
 */

import Link from '../components/RouterLink';
import NextLink from 'next/link';
import { HeroBackground } from '../components/HeroBackground';
import { BlogArticleActions } from '../components/BlogArticleActions';
import { BookOpen, Clock, Calendar, Sparkles, CheckCircle2, ShieldCheck, BarChart3, ArrowRight, ArrowLeft } from 'lucide-react';
import { BLOG_POSTS, type BlogPost } from '../content/blog';

export function BlogArticleView({ slug, article: edited, alternate, related = BLOG_POSTS, locale = 'en' }: { slug: string; article?: BlogPost; alternate?: string; related?: BlogPost[]; locale?: 'en' | 'fa' }) {
  const fa = locale === 'fa';
  const article = edited ?? BLOG_POSTS.find((post) => post.slug === slug || post.id === slug);
      if (!article) {
        return (
          <div className="w-full min-h-[70vh] flex flex-col items-center justify-center px-5 pt-32 pb-24 text-center pointer-events-auto relative isolate">
            <div className="p-4 rounded-full bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 mb-4 shadow-sm">
              <BookOpen size={32} />
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#10233F] mb-3">
              {fa ? 'مقاله پیدا نشد' : 'Article Not Found'}
            </h1>
            <p className="text-sm sm:text-base text-gray-600 mb-8 max-w-md">
              {fa ? 'مقالهٔ درخواستی پیدا نشد.' : 'The requested journal article could not be located or may have been moved.'}
            </p>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#002D70] hover:bg-[#071B33] text-white font-bold text-sm transition-all shadow-md shadow-[#002D70]/20"
            >
              <ArrowLeft size={16} className="rtl:rotate-180" />
              <span>{fa ? 'بازگشت به مقاله‌ها' : 'Return to All Articles'}</span>
            </Link>
          </div>
        );
      }

      const otherArticles = related.filter(p => p.id !== article.id);

      return (
        <div className="w-full pointer-events-auto bg-transparent min-h-screen pt-28 sm:pt-36 pb-24 relative isolate">
          <HeroBackground />
          <div className="px-5 sm:px-8 max-w-5xl mx-auto w-full">

            {/* BACK BUTTON NAVIGATION */}
            <div className="mb-8 flex flex-wrap items-center gap-5">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/90 backdrop-blur-md border border-[#1267E5]/20 text-[#002D70] hover:text-[#071B33] hover:bg-white text-xs sm:text-sm font-bold transition-all shadow-sm hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5]"
              >
                <ArrowLeft size={16} className="rtl:rotate-180" />
                <span>{fa ? 'بازگشت به بلاگ' : 'Back to Journal Articles'}</span>
              </Link>
              {alternate && <NextLink href={alternate} hrefLang={fa ? 'en' : 'fa'} lang={fa ? 'en' : 'fa'} className="font-semibold text-blue-800 underline">{fa ? 'English' : 'فارسی'}</NextLink>}
            </div>

            {/* MAIN ARTICLE CARD */}
            <article className="bg-white/90 backdrop-blur-2xl rounded-[32px] border border-[#1267E5]/20 shadow-2xl overflow-hidden mb-16">

              {/* HERO BANNER (Aviation Navy Gradient) */}
              <div className="bg-gradient-to-br from-[#071B33] via-[#002D70] to-[#0A2540] text-white p-6 sm:p-12 lg:p-16 relative overflow-hidden border-b border-[#1267E5]/30">
                <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-[#1267E5]/20 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -left-20 -top-20 w-96 h-96 bg-[#EE1C25]/15 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-gray-200 mb-6">
                    <span className="bg-[#EE1C25] text-white font-extrabold px-3 py-1 rounded-full uppercase tracking-wider text-[11px] shadow-sm shadow-[#EE1C25]/30">
                      {article.category}
                    </span>
                    <span className="flex items-center gap-1.5 text-blue-100/90 font-mono text-xs">
                      <Clock size={14} className="text-blue-300" />
                      {article.readTime}
                    </span>
                    <span className="flex items-center gap-1.5 text-blue-100/90 font-mono text-xs">
                      <Calendar size={14} className="text-blue-300" />
                      {article.date}
                    </span>
                  </div>

                  <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-6 leading-tight">
                    {article.title}
                  </h1>

                  {/* AUTHOR BAR */}
                  <div className="mt-8 pt-8 border-t border-white/15 flex flex-wrap items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                      <AuthorInitials name={article.author.name} className="w-12 h-12 border-2 border-[#1267E5] shadow-md" />
                      <div>
                        <div className="text-sm font-bold text-white flex items-center gap-1.5">
                          {article.author.name}
                          <ShieldCheck size={16} className="text-[#8CBD00]" />
                        </div>
                        <div className="text-xs text-blue-200/80 font-medium">
                          {article.author.role}
                        </div>
                      </div>
                    </div>

                    <BlogArticleActions />
                  </div>
                </div>
              </div>

              {/* ARTICLE CONTENT */}
              <div className="p-6 sm:p-12 lg:p-16">

                {/* EXECUTIVE SUMMARY */}
                {article.content.executiveSummary && (
                  <div className="mb-12 p-6 sm:p-8 rounded-3xl bg-blue-50/90 border border-[#1267E5]/25 shadow-xs">
                    <div className="flex items-center gap-2 mb-3 text-[#002D70] font-extrabold text-xs uppercase tracking-wider">
                      <Sparkles size={16} className="text-[#1267E5]" />
                      <span>{fa ? 'خلاصهٔ مدیریتی' : 'Executive Summary for Airline Leadership'}</span>
                    </div>
                    <p className="text-base sm:text-lg text-gray-900 leading-relaxed font-sans font-medium">
                      {article.content.executiveSummary}
                    </p>
                  </div>
                )}

                {/* INTRO */}
                <div className="text-lg sm:text-xl text-gray-800 leading-relaxed font-serif mb-12 pl-4 border-l-4 border-[#002D70]">
                  {article.content.intro}
                </div>

                {/* SECTIONS */}
                <div className="space-y-12">
                  {article.content.sections.map((section, idx) => (
                    <div key={idx} className="bg-slate-50/90 rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-xs">

                      <h2 className="text-xl sm:text-3xl font-extrabold text-[#10233F] tracking-tight mb-6">
                        {section.heading}
                      </h2>

                      <div className="space-y-4 text-gray-800 text-base sm:text-lg leading-relaxed mb-6">
                        {section.body.map((p, pIdx) => (
                          <p key={pIdx}>{p}</p>
                        ))}
                      </div>

                      {section.quote && (
                        <blockquote className="my-8 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#071B33] to-[#002D70] text-white border-l-4 border-[#EE1C25] font-serif italic text-base sm:text-lg shadow-md">
                          "{section.quote}"
                        </blockquote>
                      )}

                      {!!section.bulletPoints?.length && (
                        <div className="mt-6 pt-6 border-t border-slate-200">
                          <span className="text-xs font-bold uppercase tracking-wider text-[#002D70] mb-3 block">
                            {fa ? 'قابلیت‌های اصلی جویا فلیت' : 'Key Capabilities in Joya Fleet:'}
                          </span>
                          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {section.bulletPoints.map((bp, bpIdx) => (
                              <li key={bpIdx} className="flex items-start gap-2.5 text-sm font-semibold text-gray-900 bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
                                <CheckCircle2 size={16} className="text-[#1267E5] shrink-0 mt-0.5" />
                                <span>{bp}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {section.images?.map((image) => (
                        <img key={image.src} src={image.src} alt={image.alt} width={image.width} height={image.height}
                          loading="lazy" decoding="async" className="mt-6 h-auto max-w-full rounded-xl" />
                      ))}
                    </div>
                  ))}
                </div>

                {/* TAKEAWAYS */}
                <div className="mt-12 p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-[#071B33] to-[#002D70] text-white border border-[#1267E5]/30 shadow-xl">
                  <h3 className="text-xl font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-[#EE1C25] text-white flex items-center justify-center shadow-xs">
                      <BarChart3 size={18} />
                    </div>
                    <span>{fa ? 'نکته‌های کلیدی' : 'Key Executive Takeaways'}</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {article.content.takeaways.map((takeaway, tIdx) => (
                      <div key={tIdx} className="flex items-start gap-3 p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10">
                        <div className="w-6 h-6 rounded-full bg-[#EE1C25] text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                          {tIdx + 1}
                        </div>
                        <p className="text-xs sm:text-sm text-gray-100 font-medium leading-relaxed">
                          {takeaway}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* DEMO CTA */}
                <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div>
                    <h4 className="text-lg font-bold text-[#10233F] mb-1">
                      {fa ? 'امکانات جویا فلیت را در یک دموی عملیاتی ببینید.' : 'Ready to modernize your airline operations?'}
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-600">
                      {fa ? 'برای نمایش گردش کار مورد نیازتان با تیم مهندسی هوانوردی ما هماهنگ کنید.' : 'Schedule a live interactive workflow demonstration with our aviation engineering team.'}
                    </p>
                  </div>
                  <Link
                    to="/contact?intent=demo"
                    className="px-8 py-4 rounded-xl bg-[#EE1C25] hover:bg-[#D4151D] text-white font-bold text-sm transition-all whitespace-nowrap shadow-lg shadow-[#EE1C25]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE1C25]"
                  >
                    {fa ? 'درخواست دمو' : 'Request a Demo'}
                  </Link>
                </div>

              </div>
            </article>

            {/* OTHER ARTICLES SECTION */}
            {otherArticles.length > 0 && (
              <div className="mt-16">
                <h3 className="text-2xl font-extrabold text-[#10233F] tracking-tight mb-8">
                  {fa ? 'مقاله‌های دیگر' : 'Explore Other Journal Articles'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {otherArticles.map((post) => (
                    <Link
                      key={post.id}
                      to={`/blog/${post.slug}`}
                      className="bg-white/90 backdrop-blur-md rounded-3xl p-6 border border-[#1267E5]/20 hover:border-[#1267E5] hover:bg-white transition-all shadow-md hover:shadow-xl flex flex-col justify-between group"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20">
                            {post.category}
                          </span>
                          <span className="text-xs text-gray-500 font-mono flex items-center gap-1">
                            <Clock size={12} className="text-[#1267E5]" />
                            {post.readTime}
                          </span>
                        </div>
                        <h4 className="text-base sm:text-lg font-bold text-[#10233F] group-hover:text-[#1267E5] transition-colors line-clamp-2 mb-2">
                          {post.title}
                        </h4>
                        <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed mb-4">
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#002D70]">
                        <span className="font-mono text-gray-500 text-[11px]">{post.date}</span>
                        <span className="flex items-center gap-1 text-[#EE1C25] group-hover:translate-x-1 transition-transform">
                          {fa ? 'خواندن مقاله' : 'Read Article'} <ArrowRight size={14} className="rtl:rotate-180" />
                        </span>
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
