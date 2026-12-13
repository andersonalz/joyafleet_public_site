"use client";

import { visualField } from '../content/visual-binding';
import type { ContentSection } from '../content/site-contract';
import { RELEASE_LIST_COPY, indexText } from '../content/index-copy';
import { useState } from 'react';
import Link from './RouterLink';
import type { UpdateRelease } from '../content/updates';
import { Sparkles, Calendar, Search, ArrowRight } from 'lucide-react';

export function UpdatesOverviewClient({ releases, section }: { releases: UpdateRelease[]; section?: ContentSection }) {
  const copy = (key: string) => indexText(section, RELEASE_LIST_COPY, key);
  const [searchQuery, setSearchQuery] = useState('');
  const filteredUpdates = releases.filter((item) => {
    const query = searchQuery.toLowerCase();
    return searchQuery === '' || item.title.toLowerCase().includes(query) || item.version.toLowerCase().includes(query) || item.summary.toLowerCase().includes(query) || item.sections.some((section) => section.title.toLowerCase().includes(query) || section.explanation.toLowerCase().includes(query) || section.bulletPoints.some((point) => point.toLowerCase().includes(query)));
  });
  return <>        {/* SEARCH & FILTER BAR */}
        <div className="bg-white/80 backdrop-blur-xl p-4 sm:p-6 rounded-[28px] border border-gray-200/90 shadow-sm mb-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-bold text-gray-700 uppercase tracking-wider">
            <Sparkles size={16} className="text-amber-500" />
            <span {...visualField("releases", 'listCaption')}>{copy('listCaption')}</span>
          </div>

          <div className="relative w-full sm:w-80">
            <Search size={16} className="absolute start-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input {...visualField("releases", 'searchPlaceholder')}
              type="text"
              placeholder={copy('searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full ps-10 pe-4 py-2.5 bg-white border border-gray-200 rounded-full text-xs sm:text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 transition-all"
            />
          </div>
        </div>

        {/* RELEASES LIST / CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredUpdates.map((release) => (
            <Link
              key={release.id}
              to={`/updates/${release.slug}`}
              className="group bg-white/80 backdrop-blur-md rounded-[28px] p-6 sm:p-8 border border-gray-200/90 hover:border-gray-950 hover:bg-white transition-all shadow-sm hover:shadow-xl flex flex-col justify-between"
            >
              <div>
                {/* Release Tag & Date */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-mono font-extrabold px-3 py-1 rounded-full bg-gray-950 text-amber-400 shadow-2xs">
                    {release.id}
                  </span>
                  <span className="text-xs font-medium text-gray-500 flex items-center gap-1 font-mono">
                    <Calendar size={12} />
                    {release.date}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-bold text-gray-950 group-hover:text-amber-600 transition-colors tracking-tight mb-3 line-clamp-2">
                  {release.title}
                </h3>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-gray-600 line-clamp-3 leading-relaxed mb-6">
                  {release.summary}
                </p>

                {/* Section Headers Preview Pills */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {release.sections.map((sec, sIdx) => (
                    <span
                      key={sIdx}
                      className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-gray-100 text-gray-700 border border-gray-200/60"
                    >
                      {sec.key || sec.title}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                {/* Card Footer */}
                <div className="pt-4 border-t border-gray-100 flex items-center justify-end">
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-gray-950 group-hover:text-amber-600 transition-colors">
                    <span {...visualField("releases", 'releaseAction')}>{copy('releaseAction')}</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

</>;
}
