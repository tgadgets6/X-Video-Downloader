import React from 'react';
import { Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-gray-900 bg-gray-950 py-8 text-xs text-gray-500">
      <div className="max-w-6xl mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="font-display font-bold text-gray-400">XDownloader</span>
          <span className="text-gray-700">|</span>
          <span>Fast, Online, secure video processing framework</span>
        </div>
        
        <div className="flex items-center gap-6">
          <a href="#how-to-use-section" className="hover:text-gray-300 transition-colors duration-150">How to Use</a>
          <a href="#seoguide-section" className="hover:text-gray-300 transition-colors duration-150">Guides</a>
        </div>

        <div>
          <span>&copy; {currentYear} XDownloader. Strictly private stream conversion.</span>
        </div>
      </div>
    </footer>
  );
}
