import React, { useState } from 'react';
import { TweetVideoDetails, VideoFormat } from '../types';
import { Play, Download, Music, Video, User, ChevronRight, CheckCircle, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

interface FormatGridProps {
  details: TweetVideoDetails;
}

export default function FormatGrid({ details }: FormatGridProps) {
  const [downloadingFormatId, setDownloadingFormatId] = useState<string | null>(null);

  const handleDownloadClick = (format: VideoFormat) => {
    setDownloadingFormatId(format.id);
    setTimeout(() => {
      setDownloadingFormatId(null);
    }, 4000);

    // Create standard dynamic anchor element to trigger direct CDN attachment delivery,
    // which triggers native file save dialogs rather than in-browser playback where supported.
    const a = document.createElement('a');
    a.href = format.url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    // Some browsers enforce download attribute for original domain matching.
    a.setAttribute('download', `x_downloader_${details.id}_${format.id}.${format.type === 'audio' ? 'mp3' : 'mp4'}`);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const getFormatIcon = (type: 'video' | 'audio') => {
    if (type === 'audio') return <Music className="w-5 h-5 text-pink-400" />;
    return <Video className="w-5 h-5 text-blue-400" />;
  };

  const getBadgeStyle = (id: 'hd' | 'sd' | 'audio') => {
    switch (id) {
      case 'hd':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'sd':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'audio':
        return 'bg-pink-500/10 text-pink-400 border-pink-500/20';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, type: 'spring', damping: 20 }}
      className="w-full max-w-4xl mx-auto mt-12 px-2"
    >
      <div className="bg-gray-900/80 border border-gray-850 rounded-3xl overflow-hidden backdrop-blur-xl shadow-2xl shadow-blue-500/5 grid grid-cols-1 md:grid-cols-12 gap-0 relative">
        <div className="absolute top-0 left-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />

        {/* Media Side Info */}
        <div className="md:col-span-5 p-6 md:p-8 bg-gray-950/40 border-r border-gray-850 flex flex-col justify-between">
          <div>
            {/* User details */}
            <div className="flex items-center gap-3 mb-6">
              <img
                src={details.author.avatarUrl}
                alt={details.author.name}
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full border border-gray-800"
              />
              <div className="overflow-hidden">
                <h4 className="text-white font-medium text-sm leading-tight truncate">{details.author.name}</h4>
                <p className="text-gray-500 text-xs truncate">@{details.author.screenName}</p>
              </div>
            </div>

            {/* Tweet content */}
            <div className="text-gray-300 text-sm leading-relaxed mb-6 bg-gray-900/50 p-4 rounded-2xl border border-gray-850/60 max-h-36 overflow-y-auto font-sans">
              <span className="text-xs text-blue-500 block mb-1 font-mono uppercase tracking-wide">POST CONTENT</span>
              {details.text || "Direct system download stream."}
            </div>
          </div>

          {/* Media thumbnail card */}
          <div className="relative rounded-2xl overflow-hidden aspect-video group bg-gray-950 border border-gray-800">
            <img
              src={details.thumbnail}
              alt="Video Thumbnail"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <div className="p-3 bg-white/15 backdrop-blur-md rounded-full text-white border border-white/20 select-none shadow-lg">
                <Play className="w-5 h-5 fill-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Formats Grid Side */}
        <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-between bg-gray-900/40">
          <div>
            <div className="mb-6">
              <h3 className="font-display font-bold text-xl text-white">Select Conversion Format</h3>
              <p className="text-xs text-gray-400 mt-1">Our server extracted multiple streaming file properties. Choose an option below.</p>
            </div>

            <div className="space-y-4">
              {details.formats.map((format) => {
                const isDownloading = downloadingFormatId === format.id;
                return (
                  <div
                    key={format.id}
                    className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-2xl bg-gray-950 border border-gray-850 hover:border-gray-800/80 transition-all duration-200 gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-gray-900 rounded-xl border border-gray-800/60">
                        {getFormatIcon(format.type)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-white font-semibold text-sm leading-none">{format.name}</span>
                          <span className={`text-[10px] px-2 py-0.5 rounded border ${getBadgeStyle(format.id)} leading-none font-mono font-medium uppercase`}>
                            {format.id}
                          </span>
                        </div>
                        <p className="text-gray-500 text-xs mt-1.5 font-mono">{format.resolution}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleDownloadClick(format)}
                      disabled={isDownloading}
                      className={`w-full sm:w-auto px-4 py-2.5 rounded-xl font-medium text-xs flex items-center justify-center gap-2 transition-all duration-200 select-none ${
                        isDownloading
                          ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25'
                          : 'bg-white hover:bg-gray-150 text-gray-950 shadow-md hover:shadow-lg hover:shadow-white/5 cursor-pointerActive'
                      }`}
                    >
                      {isDownloading ? (
                        <>
                          <CheckCircle className="w-4 h-4 animate-bounce text-emerald-400" />
                          <span>Preparing file...</span>
                        </>
                      ) : (
                        <>
                          <Download className="w-4 h-4" />
                          <span>Download Link</span>
                          <ChevronRight className="w-3.5 h-3.5 opacity-55" />
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-gray-850/60 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>Right-click any 'Download Link' and choose "Save Link As..." if files play directly in your browser.</span>
            </div>
            <p className="text-[11px] text-gray-600">
              Files are converted in real-time. For ultra-resilient outputs, fallback servers are constantly queried.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
