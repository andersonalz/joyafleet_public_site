"use client";

import { useState } from 'react';
import { Check, Share2 } from 'lucide-react';

export function UpdateShareAction({ locale = 'en' }: { locale?: 'en' | 'fa' }) {
  const [copied, setCopied] = useState(false);
  const handleShare = () => {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return <div className="flex items-center gap-3"><button onClick={handleShare} className="px-4 py-2 rounded-full bg-white/10 text-white text-xs font-bold hover:bg-white/20 transition-colors flex items-center gap-1.5">{copied ? <><Check size={14} className="text-emerald-400" /><span>{locale === 'fa' ? 'پیوند کپی شد' : 'Link Copied!'}</span></> : <><Share2 size={14} /><span>{locale === 'fa' ? 'اشتراک‌گذاری یادداشت' : 'Share Release Notes'}</span></>}</button></div>;
}
