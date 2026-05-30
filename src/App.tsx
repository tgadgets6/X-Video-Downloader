import React, { useState } from 'react';
import Header from './components/Header';
import DownloaderForm from './components/DownloaderForm';
import FormatGrid from './components/FormatGrid';
import HowToUse from './components/HowToUse';
import FAQAndSEO from './components/FAQAndSEO';
import Footer from './components/Footer';
import { TweetVideoDetails } from './types';
import { motion } from 'motion/react';
import { Twitter, Sparkles, Shield, DownloadCloud } from 'lucide-react';

export default function App() {
  const [videoDetails, setVideoDetails] = useState<TweetVideoDetails | null>(null);

  const handleDownloadSuccess = (details: TweetVideoDetails) => {
    setVideoDetails(details);
  };

  const handleReset = () => {
    setVideoDetails(null);
  };

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col justify-between selection:bg-blue-500/30 selection:text-blue-300 relative">
      {/* Absolute visual patterns */}
      <div className="absolute top-0 inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/15 via-gray-950 to-gray-950 pointer-events-none -z-20" />
      
      {/* Fine-grid line wallpaper overlay */}
      <div className="absolute top-0 inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,_transparent_1.5px),_linear-gradient(90deg,_rgba(255,255,255,0.015)_1px,_transparent_1.5px)] bg-[size:40px_40px] pointer-events-none -z-20" />

      <div>
        <Header />

        {/* Hero Section */}
        <main className="pt-20 pb-16 relative">
          <div className="max-w-6xl mx-auto px-4 md:px-6 text-center">
            
            {/* Top decorative badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 bg-blue-500/10 border border-blue-500/20 px-3.5 py-1.5 rounded-full text-blue-400 text-xs sm:text-sm font-semibold tracking-wide uppercase mb-6"
            >
              <Sparkles className="w-4 h-4 animate-pulse text-blue-400" />
              <span>Full-Stack v10 Resolution</span>
            </motion.div>

            {/* Catchy dynamic header pairing */}
            <motion.h1
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-[1.1] mb-6"
            >
              Streamlined X & Twitter <br />
              <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">
                Video Downloader
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto font-sans leading-relaxed mb-12"
            >
              Paste any tweet link below to convert, extract, and download high-definition MP4 videos, GIFs, and high-bitrate MP3 audio archives immediately. No browser tools or account tokens needed.
            </motion.p>

            {/* Downloader input segment container */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="relative"
            >
              <DownloaderForm onSuccess={handleDownloadSuccess} onReset={handleReset} />
            </motion.div>

            {/* Displaying extracted formats immediately */}
            <div className="mt-8">
              {videoDetails && (
                <FormatGrid details={videoDetails} />
              )}
            </div>

            {/* Micro details row below input */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs text-gray-500 font-mono select-none"
            >
              <span className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-emerald-500" /> Secure Processing
              </span>
              <span className="text-gray-800">•</span>
              <span className="flex items-center gap-1.5">
                <DownloadCloud className="w-4 h-4 text-blue-500" /> Unlimited Formats
              </span>
              <span className="text-gray-800">•</span>
              <span className="flex items-center gap-1.5">
                <Twitter className="w-4 h-4 text-sky-500" /> Standard X / Twitter Posts
              </span>
            </motion.div>

          </div>
        </main>

        {/* Step by step help instructions */}
        <HowToUse />

        {/* FAQ, SEO Descriptions, and Blog Module */}
        <FAQAndSEO />
      </div>

      <Footer />
    </div>
  );
}
