import React, { useState } from 'react';
import { Bookmark, HelpCircle, FileText, ChevronDown, ChevronUp, CheckCircle, Search, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function FAQAndSEO() {
  const [activeFAQ, setActiveFAQ] = useState<number | null>(null);
  const [bookmarked, setBookmarked] = useState(false);

  const h1Variations = [
    { text: 'X / Twitter Video Downloader — Fast, Free, Secure Converter', tag: 'High CTR' },
    { text: 'Save X Videos Online: Download Twitter MP4s in HD Instantly', tag: 'Action Oriented' },
    { text: 'The Ultimate Twitter Video Downloader & Audio Extractor', tag: 'Feature Focused' }
  ];

  const metaDescriptions = [
    'Save X and Twitter videos to your iPhone, Android, or PC in seconds. No apps, 100% free, fast HD MP4 downloads with audio extraction support.',
    'Fastest online Twitter video downloader. Paste any tweet URL to convert and download Twitter videos to MP4 HD and MP3 instantly.',
    'Looking to download Twitter videos? Use our free X video downloader to save MP4 in High-Definition and extract audio streams in one click.',
    'Save X (Twitter) video posts to your device immediately. Safe, private, and unlimited converter supporting high definitions and audio.',
    'Convert Twitter posts containing videos or GIFs to MP4 on any mobile or desktop device. No registration or installation required.'
  ];

  const faqs = [
    {
      q: 'Is it free to download Twitter / X videos here?',
      a: 'Yes, our Twitter video downloader is 100% free and unlimited. You can convert as many video and GIF posts as you want with no registrations or hidden fees.'
    },
    {
      q: 'How can I download videos on iPhone or Android?',
      a: 'On mobile, simply open the X app, tap the share icon under any tweet containing a video, and copy the link. Paste it into our input field, hit download, and download your chosen MP4 or MP3 file directly to your files.'
    },
    {
      q: 'What formats are supported by XVideo Downloader?',
      a: 'We support High-Quality MP4 Video (usually up to 1080p or 720p HD based on the source), Standard-Quality MP4 (480p/360p for optimized storage), and instant MP3 high-quality audio extraction.'
    },
    {
      q: 'Can I download videos from private Twitter accounts?',
      a: 'No, due to security structures and content privacy rules, our system cannot crawl media belonging to private user accounts. The post must be public.'
    }
  ];

  const handleBookmark = () => {
    setBookmarked(true);
    setTimeout(() => setBookmarked(false), 3000);
    alert("Press Ctrl + D (or Cmd + D on Mac) to bookmark this page to your browser's bookmark list instantly!");
  };

  return (
    <section className="py-20 bg-gray-950/40 border-t border-gray-900" id="seoguide-section">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        
        {/* SEO Metadata Box */}
        <div className="mb-20 p-6 md:p-8 rounded-2xl bg-gray-900/60 border border-gray-800 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-xl" />
          <div className="flex items-center gap-2 text-blue-400 mb-4 text-sm font-semibold tracking-wide uppercase">
            <Search className="w-4 h-4" />
            <span>SEO & Marketing Assets (Strategic Deployment)</span>
          </div>
          <h3 className="font-display text-xl font-bold text-white mb-6">Optimized Page Title & Snippets</h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Catchy H1 Variants */}
            <div>
              <span className="text-xs text-gray-400 block mb-2 font-mono uppercase">H1 Tag Variations (Highly Optimized)</span>
              <div className="space-y-3">
                {h1Variations.map((h, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-gray-950 border border-gray-800/80 text-sm">
                    <span className="text-gray-200 font-medium">{h.text}</span>
                    <span className="text-[10px] bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/15 font-mono">
                      {h.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Clickable SEO Meta Descriptions */}
            <div>
              <span className="text-xs text-gray-400 block mb-2 font-mono uppercase">SEO Meta Descriptions (&lt; 160 Characters)</span>
              <div className="space-y-3 max-h-56 overflow-y-auto pr-2">
                {metaDescriptions.map((desc, i) => (
                  <div key={i} className="p-3 rounded-lg bg-gray-950 border border-gray-800/80 text-xs text-gray-400 leading-relaxed relative">
                    <div className="absolute top-2 right-2 text-[10px] text-gray-600 font-mono">
                      {desc.length} chars
                    </div>
                    {desc}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Blog Post Integration and Guide */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start mb-20">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-2 text-blue-400 text-sm font-semibold uppercase tracking-wider">
              <FileText className="w-4 h-4" />
              <span>Media Educational Core</span>
            </div>
            
            <h3 className="font-display text-2xl md:text-3xl font-extrabold text-white leading-tight">
              How to Save X (Twitter) Videos to Your iPhone or PC
            </h3>
            
            <div className="prose prose-invert text-gray-400 text-sm md:text-base leading-relaxed space-y-5">
              <p>
                In the digital era of instant social feeds, X (formerly Twitter) stands out as a powerful platform for sharing information, news, and immersive visual footage. However, a major feature absent from the interface is a native "Save Video" button. Whether you want to back up tutorial clips or store critical files offline, copying and resolving direct URL links offers immediate utility.
              </p>
              
              <div className="border-l-2 border-blue-500 pl-4 my-6 italic text-gray-300">
                "Understanding the exact process behind Twitter MP4 converters is the key to managing media locally across desktop and mobile browsers."
              </div>

              <h4 className="font-display font-semibold text-lg text-white mt-6">Step 1: Save X Videos Directly to Your PC (Mac or Windows)</h4>
              <p>
                Downloading videos to your desktop is exceptionally comfortable. Visit X in Google Chrome, Firefox, or Safari and load the desired post timeline. Right-click the address bar or tap the share tray to copy the link. Paste this URL directly into <strong>XVideo Downloader</strong>. The backend intercepts the API container, grabs the CDN links, and displays a responsive resolution table. Right-click the 'Download' action to download the raw MP4 stream securely.
              </p>

              <h4 className="font-display font-semibold text-lg text-white mt-4">Step 2: Save X Videos onto an iPhone or iPad</h4>
              <p>
                iOS users often struggle with direct downloader streams. On a standard iPhone, navigate to the X app, tap the <strong>Share</strong> button, then select <strong>Copy Link</strong>. Load this web tool inside Safari. Once the formats are generated, tap download and Safari will query the direct CDN file. Click the download prompt inside Safari's menu tray to save the video immediately in the <strong>Files</strong> workspace.
              </p>

              <h4 className="font-display font-semibold text-lg text-white mt-4">The Twitter MP4 Converter Advantage</h4>
              <p>
                By using an web-based decoder, you avoid downloading sketchy third-party applications that require access keys or inject adware. Always use tools that prioritize security, require no login accounts, and support pristine high-bitrate media files.
              </p>
            </div>

            {/* Natural Bookmark CTA Widget */}
            <div className="p-6 md:p-8 rounded-2xl bg-gradient-to-br from-blue-900/20 via-indigo-900/10 to-transparent border border-blue-500/20 mt-10">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div>
                  <h4 className="font-display font-bold text-lg text-white flex items-center gap-2">
                    <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    Bookmark XVideo Downloader
                  </h4>
                  <p className="text-gray-400 text-xs md:text-sm mt-1.5 max-w-lg">
                    Never lose access to high-speed Twitter video conversions. Save us to your browser's favorites toolbar so you can resolve any X post URL in single-click convenience.
                  </p>
                </div>
                
                <button
                  onClick={handleBookmark}
                  className="px-5 py-2.5 bg-blue-500 hover:bg-blue-600 transition-colors duration-200 rounded-xl text-white text-sm font-semibold flex items-center gap-2 shadow-lg shadow-blue-500/10 select-none shrink-0"
                >
                  {bookmarked ? (
                    <>
                      <CheckCircle className="w-4 h-4 animate-bounce" />
                      <span>Bookmarked!</span>
                    </>
                  ) : (
                    <>
                      <Bookmark className="w-4 h-4" />
                      <span>Bookmark Tool</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Collapsible FAQ Widget */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-indigo-400 text-sm font-semibold uppercase tracking-wider">
              <HelpCircle className="w-4 h-4" />
              <span>Frequently Asked Questions</span>
            </div>

            <h3 className="font-display text-2xl font-bold text-white">Questions & Answers</h3>

            <div className="space-y-4">
              {faqs.map((faq, idx) => {
                const isOpen = activeFAQ === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-xl border border-gray-800/80 bg-gray-900/30 overflow-hidden transition-all duration-200"
                  >
                    <button
                      onClick={() => setActiveFAQ(isOpen ? null : idx)}
                      className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 font-semibold text-sm md:text-base text-gray-200 hover:text-white transition-colors duration-200"
                    >
                      <span>{faq.q}</span>
                      {isOpen ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="px-5 pb-5 pt-1 text-xs md:text-sm text-gray-400 leading-relaxed border-t border-gray-800/40">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
