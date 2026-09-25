/*
 * Copyright 2026 Joya Fleet
 * SPDX-License-Identifier: Apache-2.0
 */

import { BookOpen } from 'lucide-react';
import { HeroBackground } from '../components/HeroBackground';
import { BlogOverviewClient } from '../components/BlogOverviewClient';

export default function Blog() {
  return (
    <div className="w-full pointer-events-auto bg-transparent min-h-screen pt-32 sm:pt-40 pb-24 relative isolate">
      <HeroBackground />
      <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
        <div className="max-w-3xl mb-12 sm:mb-16 bg-white/88 backdrop-blur-xl rounded-3xl p-6 sm:p-10 border border-gray-200/80 shadow-xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#002D70] text-white text-xs font-bold tracking-wider uppercase mb-6 shadow-sm border border-[#1267E5]/30">
            <BookOpen size={14} className="text-[#8CBD00]" />
            <span>Aviation Technology & Operations Journal</span>
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#10233F] tracking-tight mb-6 leading-tight">Insights for Modern Airline Leaders</h1>
          <p className="text-base sm:text-xl text-gray-700 leading-relaxed">In-depth technical analysis, operational strategies, and regulatory guides on flight scheduling, OCC dispatch, automated FTL compliance, and fleet management.</p>
        </div>
        <BlogOverviewClient />
      </div>
    </div>
  );
}
