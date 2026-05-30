import React from 'react';
import { Twitter, ShieldCheck } from 'lucide-react';

export default function Header() {
  return (
    <header className="w-full border-b border-gray-800/60 bg-gray-950/45 backdrop-blur-md sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-6xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-blue-500/10 border border-blue-500/25 rounded-xl text-blue-400">
            <Twitter className="w-5 h-5" id="header-logo-icon" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight bg-gradient-to-r from-white via-gray-200 to-gray-500 bg-clip-text text-transparent">
            X<span className="text-blue-500 font-medium">Downloader</span>
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs md:text-sm text-gray-400">
          <div className="flex items-center gap-1.5 bg-emerald-500/10 text-emerald-400 px-3 py-1.5 border border-emerald-500/20 rounded-full font-medium">
            <ShieldCheck className="w-4 h-4" />
            <span>Secure & Unlimited</span>
          </div>
        </div>
      </div>
    </header>
  );
}
