"use client";

import { useState } from 'react';
import { Bookmark, Check, Share2 } from 'lucide-react';

export function BlogArticleActions() {
  const [copied, setCopied] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const handleShare = () => {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return <div className="flex items-center gap-3"><button onClick={handleShare} className="p-2.5 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-all border border-white/10" title="Copy Article Link">{copied ? <Check size={16} className="text-[#8CBD00]" /> : <Share2 size={16} />}</button><button onClick={() => setBookmarked(!bookmarked)} className={`p-2.5 rounded-xl transition-all border ${bookmarked ? 'bg-[#EE1C25] text-white border-[#EE1C25] shadow-md shadow-[#EE1C25]/25' : 'bg-white/10 text-white hover:bg-white/20 border-white/10'}`} title="Bookmark Article"><Bookmark size={16} /></button></div>;
}
