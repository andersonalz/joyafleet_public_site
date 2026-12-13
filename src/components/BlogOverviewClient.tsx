"use client";
import { visualField } from '../content/visual-binding';
import type { ContentSection } from '../content/site-contract';
import { NewsletterSignup } from './NewsletterSignup';
import { BLOG_LIST_COPY, indexText } from '../content/index-copy';
import { AuthorInitials } from './AuthorInitials';

import { useState } from 'react';
import Link from './RouterLink';
import type { BlogPost } from '../content/blog';
import { Clock, Calendar, Search, Sparkles, ShieldCheck, ArrowRight } from 'lucide-react';

export type BlogCard = Omit<BlogPost, 'content'>;

export function BlogOverviewClient({ posts, section }: { posts: BlogCard[]; section?: ContentSection }) {
  const copy = (key: string) => indexText(section, BLOG_LIST_COPY, key);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const categories = ['All', ...new Set(posts.map((post) => post.category))];
  const filteredPosts = posts.filter((post) => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const query = searchQuery.toLowerCase();
    return matchesCategory && (searchQuery === '' || post.title.toLowerCase().includes(query) || post.excerpt.toLowerCase().includes(query) || post.tags.some((tag) => tag.toLowerCase().includes(query)));
  });
  const featuredArticle = posts.find((post) => post.featured) || posts[0];
  return <>        {/* SEARCH & CATEGORY FILTER BAR */}
        <div className="bg-white/90 backdrop-blur-xl p-4 sm:p-6 rounded-[28px] border border-[#1267E5]/20 shadow-lg mb-12 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat === 'All' ? copy('allCategories') : cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5] ${
                  selectedCategory === cat
                    ? 'bg-[#002D70] text-white shadow-md shadow-[#002D70]/25'
                    : 'bg-white text-gray-700 hover:bg-gray-100 hover:text-[#002D70] border border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search size={16} className="absolute start-3.5 top-1/2 -translate-y-1/2 text-[#1267E5]" />
            <input {...visualField("articles", 'searchPlaceholder')}
              type="text"
              placeholder={copy('searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full ps-10 pe-4 py-2.5 bg-white border border-[#1267E5]/25 rounded-xl text-xs sm:text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1267E5] transition-all shadow-2xs"
            />
          </div>
        </div>

        {/* FEATURED HERO ARTICLE CARD */}
        {selectedCategory === 'All' && searchQuery === '' && featuredArticle && (
          <div className="mb-14">
            <div className="text-xs font-bold uppercase tracking-wider text-[#002D70] mb-4 flex items-center gap-2">
              <Sparkles size={14} className="text-[#EE1C25]" />
              <span {...visualField("articles", 'featuredLabel')}>{copy('featuredLabel')}</span>
            </div>

            <Link
              to={`/blog/${featuredArticle.slug}`}
              className="group block bg-gradient-to-br from-[#071B33] via-[#002D70] to-[#0A2540] text-white rounded-[32px] p-6 sm:p-12 border border-[#1267E5]/30 shadow-2xl hover:shadow-[#002D70]/40 transition-all relative overflow-hidden"
            >
              <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-[#1267E5]/20 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -left-20 -top-20 w-96 h-96 bg-[#EE1C25]/15 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 max-w-4xl">
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-gray-200 mb-6">
                  <span className="bg-[#C71326] text-white font-extrabold px-3 py-1 rounded-full uppercase tracking-wider text-[10px] shadow-sm shadow-[#EE1C25]/30">
                    {featuredArticle.category}
                  </span>
                  <span className="flex items-center gap-1.5 font-mono text-blue-100/90">
                    <Clock size={14} className="text-blue-300" />
                    {featuredArticle.readTime}
                  </span>
                  <span className="flex items-center gap-1.5 font-mono text-blue-100/90">
                    <Calendar size={14} className="text-blue-300" />
                    {featuredArticle.date}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4 leading-tight group-hover:text-blue-200 transition-colors">
                  {featuredArticle.title}
                </h2>

                <p className="text-sm sm:text-lg text-blue-50/90 leading-relaxed mb-8 max-w-3xl">
                  {featuredArticle.excerpt}
                </p>

                <div className="pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-6">
                  <div className="flex items-center gap-3">
                    <AuthorInitials name={featuredArticle.author.name} className="w-10 h-10 border-2 border-[#1267E5]" />
                    <div>
                      <div className="text-xs sm:text-sm font-bold text-white flex items-center gap-1">
                        {featuredArticle.author.name}
                        <ShieldCheck size={14} className="text-[#8CBD00]" />
                      </div>
                      <div className="text-[11px] text-blue-200/80">
                        {featuredArticle.author.role}
                      </div>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#C71326] hover:bg-[#A40F20] text-white font-extrabold text-xs sm:text-sm transition-all shadow-lg shadow-[#EE1C25]/25">
                    <span {...visualField("articles", 'featuredReadAction')}>{copy('featuredReadAction')}</span>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          </div>
        )}

        {/* ARTICLES CARD GRID */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#10233F] tracking-tight">
              {selectedCategory === 'All' ? 'All Articles & Technical Papers' : `${selectedCategory} Articles`}
            </h2>
            <span className="text-xs font-mono font-bold text-[#002D70] bg-[#1267E5]/10 border border-[#1267E5]/20 px-3 py-1 rounded-full">
              {filteredPosts.length} {filteredPosts.length === 1 ? 'Article' : 'Articles'}
            </span>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="bg-white/85 backdrop-blur-md rounded-3xl p-12 text-center border border-[#1267E5]/20 shadow-md">
              <Search size={32} className="mx-auto text-[#1267E5] mb-3" />
              <h3 {...visualField("articles", 'emptyHeading')} className="text-lg font-bold text-[#10233F] mb-1">{copy('emptyHeading')}</h3>
              <p {...visualField("articles", 'emptyBody')} className="text-xs text-gray-500 mb-4">{copy('emptyBody')}</p>
              <button {...visualField("articles", 'resetFilters')}
                onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
                className="px-6 py-2.5 rounded-xl bg-[#002D70] hover:bg-[#071B33] text-white text-xs font-bold transition-all shadow-sm"
              >
                {copy('resetFilters')}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <Link
                  key={post.id}
                  to={`/blog/${post.slug}`}
                  className="group bg-white/90 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-[#1267E5]/20 hover:border-[#1267E5] hover:bg-white transition-all shadow-lg hover:shadow-2xl flex flex-col justify-between relative overflow-hidden"
                >
                  {/* Subtle top accent bar */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#002D70] via-[#1267E5] to-[#EE1C25] opacity-80 group-hover:opacity-100 transition-opacity" />

                  <div>
                    {/* Category & Read Time */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20">
                        {post.category}
                      </span>
                      <span className="text-xs font-mono font-medium text-gray-500 flex items-center gap-1">
                        <Clock size={12} className="text-[#1267E5]" />
                        {post.readTime}
                      </span>
                    </div>

                    {/* Article Title */}
                    <h3 className="text-lg sm:text-xl font-bold text-[#10233F] group-hover:text-[#1267E5] transition-colors tracking-tight mb-3 line-clamp-2">
                      {post.title}
                    </h3>

                    {/* Excerpt / Summary */}
                    <p className="text-xs sm:text-sm text-gray-600 line-clamp-3 leading-relaxed mb-6">
                      {post.excerpt}
                    </p>
                  </div>

                  <div>
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {post.tags.slice(0, 3).map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-50 text-[#002D70] border border-[#1267E5]/15"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    {/* Card Footer: Date, Author & Read Button */}
                    <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <AuthorInitials name={post.author.name} className="w-7 h-7 border border-[#1267E5]/30" />
                        <div className="flex flex-col">
                          <span className="text-[11px] font-bold text-[#10233F] leading-none">
                            {post.author.name}
                          </span>
                          <span className="text-[10px] text-gray-400 font-mono mt-0.5 flex items-center gap-1">
                            <Calendar size={10} />
                            {post.date}
                          </span>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#EE1C25] group-hover:text-[#D4151D] transition-colors">
                        <span {...visualField("articles", 'readAction')}>{copy('readAction')}</span>
                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* NEWSLETTER SUBSCRIPTION (Corporate Aviation Navy & Red Theme) */}
        <div className="bg-gradient-to-br from-[#071B33] via-[#002D70] to-[#0A2540] text-white rounded-[36px] p-8 sm:p-14 border border-[#1267E5]/30 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-[#1267E5]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -left-20 -top-20 w-80 h-80 bg-[#EE1C25]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-2xl relative z-10">
            <span {...visualField("articles", 'digestEyebrow')} className="text-xs font-bold uppercase tracking-widest text-[#EE1C25] block mb-3 font-mono">
              {copy('digestEyebrow')}
            </span>
            <h3 {...visualField("articles", 'digestHeading')} className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
              {copy('digestHeading')}
            </h3>
            <p {...visualField("articles", 'digestBody')} className="text-sm sm:text-base text-blue-100/90 leading-relaxed">
              {copy('digestBody')}
            </p>
          </div>

          <NewsletterSignup section={section} digest />
        </div>
</>;
}
