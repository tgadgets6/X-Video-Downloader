import React, { useState, useEffect } from 'react';
import { TweetVideoDetails, ApiResponse } from '../types';
import { ArrowRight, Sparkles, AlertTriangle, RefreshCw, X, Clipboard, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DownloaderFormProps {
  onSuccess: (details: TweetVideoDetails) => void;
  onReset: () => void;
}

export default function DownloaderForm({ onSuccess, onReset }: DownloaderFormProps) {
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorObj, setErrorObj] = useState<{ message: string; details?: string } | null>(null);
  const [pasteSupported, setPasteSupported] = useState(false);
  const [copiedSuccess, setCopiedSuccess] = useState(false);

  useEffect(() => {
    // Check if browser clipboard api is accessible
    if (navigator && navigator.clipboard && typeof navigator.clipboard.readText === 'function') {
      setPasteSupported(true);
    }
  }, []);

  const handleClear = () => {
    setInputValue('');
    setErrorObj(null);
    onReset();
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setInputValue(text);
        setErrorObj(null);
        setCopiedSuccess(true);
        setTimeout(() => setCopiedSuccess(false), 2000);
      }
    } catch (err) {
      console.warn('Clipboard read blocked inside iframe: manual pasting is required.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorObj(null);

    const trimmedUrl = inputValue.trim();

    if (!trimmedUrl) {
      setErrorObj({
        message: 'Input is empty.',
        details: 'Please paste a valid X/Twitter video link before clicking Download.',
      });
      return;
    }

    // Client-side X/Twitter URL Validation
    const isTwitterOrX = /x\.com|twitter\.com/i.test(trimmedUrl);
    const isNumericId = /^\d+$/.test(trimmedUrl); // Allow users to enter the Tweet ID directly

    if (!isTwitterOrX && !isNumericId) {
      setErrorObj({
        message: 'Invalid URL Format',
        details: 'The pasted address must contain "twitter.com" or "x.com" (e.g., https://x.com/username/status/12345).',
      });
      return;
    }

    setLoading(true);
    onReset(); // Clear previous details while loading

    try {
      const response = await fetch('/api/download', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url: trimmedUrl }),
      });

      const result: ApiResponse = await response.json();

      if (response.ok && result.success && result.data) {
        onSuccess(result.data);
      } else {
        setErrorObj({
          message: result.error || 'Failed to convert tweet media.',
          details: result.details || 'Double check if the tweet exists, is public, and actually contains a video or GIF.',
        });
      }
    } catch (err: any) {
      setErrorObj({
        message: 'Network of Server Error',
        details: 'Unable to reach the conversion engine. Please try again in a few moments.',
      });
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4" id="downloader-form-form">
      {/* Decorative center accent glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <form onSubmit={handleSubmit} className="w-full">
        <div className="relative group p-1.5 md:p-2 bg-gray-900 border border-gray-800 rounded-2xl md:rounded-3xl shadow-xl hover:border-gray-700 transition-all duration-300 flex items-center gap-1">
          
          <div className="flex-1 flex items-center min-w-0 pl-3 md:pl-4">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                if (errorObj) setErrorObj(null);
              }}
              placeholder="Paste Twitter/X status URL or ID..."
              disabled={loading}
              className="w-full py-3 bg-transparent text-white font-medium text-sm sm:text-base placeholder-gray-500 focus:outline-none focus:ring-0 disabled:opacity-50"
            />
            
            {/* Input helpers (Clear or Paste) */}
            <div className="flex items-center gap-1.5 px-2 shrink-0 border-l border-gray-800 ml-2">
              {inputValue ? (
                <button
                  type="button"
                  onClick={handleClear}
                  className="p-1 px-2 text-gray-500 hover:text-white rounded-lg hover:bg-gray-800 transition-colors"
                  title="Clear input"
                >
                  <X className="w-4 h-4" />
                </button>
              ) : (
                pasteSupported && (
                  <button
                    type="button"
                    onClick={handlePaste}
                    className="p-1.5 px-2.5 text-xs text-blue-400 font-semibold bg-blue-500/10 border border-blue-500/15 hover:bg-blue-500/15 active:scale-95 rounded-lg transition-all flex items-center gap-1"
                    title="Paste from clipboard"
                  >
                    {copiedSuccess ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Pasted!</span>
                      </>
                    ) : (
                      <>
                        <Clipboard className="w-3.5 h-3.5" />
                        <span>Paste</span>
                      </>
                    )}
                  </button>
                )
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="px-6 md:px-8 py-3 bg-blue-500 hover:bg-font-semibold hover:bg-blue-600 active:scale-95 text-white text-sm sm:text-base font-bold rounded-xl md:rounded-2xl transition-all flex items-center justify-center gap-2 select-none shadow-lg shadow-blue-500/15 shrink-0 hover:shadow-blue-500/25 disabled:opacity-50 disabled:pointer-events-none"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span className="hidden sm:inline">Processing...</span>
                <span className="sm:hidden">Converting...</span>
              </>
            ) : (
              <>
                <span>Download</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>

      {/* Animations / Loading State Overlay */}
      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="mt-6 flex flex-col items-center justify-center gap-3 p-4 bg-gray-950/40 rounded-2xl border border-gray-900"
          >
            <div className="flex items-center gap-2 text-blue-400 font-mono text-xs tracking-wider uppercase">
              <RefreshCw className="w-4 h-4 animate-spin text-blue-500" />
              <span>Decoding Video Containers...</span>
            </div>
            <p className="text-gray-400 text-xs text-center font-sans tracking-wide">
              We are connecting to real-time microservice backplanes. This resolution usually takes 1-3 seconds.
            </p>
          </motion.div>
        )}

        {/* Custom API Error Details Card */}
        {errorObj && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="mt-6 p-5 bg-red-950/15 border border-red-500/20 text-red-200 rounded-2xl flex items-start gap-4"
          >
            <div className="p-2.5 bg-red-500/10 text-red-400 rounded-xl shrink-0 mt-0.5 border border-red-500/20">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-white text-sm md:text-base">{errorObj.message}</h4>
              <p className="text-[13px] text-gray-400 mt-1.5 leading-relaxed font-sans">{errorObj.details}</p>
              
              <div className="flex flex-wrap items-center gap-3 mt-4">
                <span className="bg-gray-900 border border-gray-800 text-gray-500 text-[10px] px-2 py-1 rounded font-mono uppercase tracking-wide">
                  ERROR RESOLUTION
                </span>
                <p className="text-gray-500 text-xs">
                  Ensure the tweet profile isn't private and the tweet hasn’t been deleted.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
