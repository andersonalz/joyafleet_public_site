/*
 * Copyright 2026 Joya Fleet
 * SPDX-License-Identifier: Apache-2.0
 */

import { Terminal } from 'lucide-react';
import { HeroBackground } from '../components/HeroBackground';
import { UpdatesOverviewClient } from '../components/UpdatesOverviewClient';

export default function Updates() {
  return (
    <div className="w-full pointer-events-auto bg-transparent min-h-screen pt-32 sm:pt-40 pb-24 relative isolate">
      <HeroBackground />
      <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
        <div className="max-w-3xl mb-12 sm:mb-16 bg-white/88 backdrop-blur-xl rounded-3xl p-6 sm:p-10 border border-gray-200/80 shadow-xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#002D70] text-white text-xs font-bold tracking-wider uppercase mb-6 shadow-sm border border-[#1267E5]/30">
            <Terminal size={14} className="text-amber-400" />
            <span>Software Releases & System Changelog</span>
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-gray-950 tracking-tight mb-6 leading-tight">Joya Fleet System Release Updates</h1>
          <p className="text-base sm:text-xl text-gray-700 leading-relaxed">Track official release versions (<span className="font-mono font-bold text-gray-950">JOYA-222-released</span>, <span className="font-mono font-bold text-gray-950">leon-221-released</span>, <span className="font-mono font-bold text-gray-950">leon-220-released</span>) featuring complete SETTINGS, ADMIN, and SCHEDULE module documentation and external JoyaWiki references.</p>
        </div>
        <UpdatesOverviewClient />
      </div>
    </div>
  );
}
