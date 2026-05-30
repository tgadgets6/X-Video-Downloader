import React from 'react';
import { Copy, PlusSquare, ArrowDownToLine, Smartphone, Laptop, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export default function HowToUse() {
  const steps = [
    {
      number: '01',
      title: 'Copy Post Link',
      desc: 'Find the Twitter/X post containing the video or GIF you want to save. Copy its link from your browser address bar or through the Share button on the mobile app.',
      icon: Copy,
      color: 'from-blue-500/20 to-indigo-500/10 border-blue-500/20 text-blue-400',
    },
    {
      number: '02',
      title: 'Paste inside Downloader',
      desc: 'Paste the copied URL into the primary input bar on our page. The system will run basic validation checks to ensure it is a valid X or Twitter address.',
      icon: PlusSquare,
      color: 'from-purple-500/20 to-pink-500/10 border-purple-500/20 text-purple-400',
    },
    {
      number: '03',
      title: 'Download Custom Format',
      desc: 'Choose your desired format from our instant format table. You can save as High Definition (MP4 HD), Standard Definition (MP4 SD), or extract audio to MP3.',
      icon: ArrowDownToLine,
      color: 'from-cyan-500/20 to-teal-500/10 border-cyan-500/20 text-cyan-400',
    },
  ];

  return (
    <section className="py-20 border-t border-gray-900 bg-gray-950/20 relative overflow-hidden" id="how-to-use-section">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full text-xs font-semibold mb-3 tracking-wide uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Smooth Process</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
            How to Use XVideo Downloader
          </h2>
          <p className="text-gray-400 text-sm md:text-base">
            Follow these three lightweight steps to convert and save video media from Twitter/X directly to your local file system, without installing any apps or browser extensions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className={`relative p-8 rounded-2xl bg-gradient-to-br ${step.color.split(' ')[0]} ${step.color.split(' ')[1]} border ${step.color.split(' ')[2]} flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-4xl font-extrabold text-white/10 select-none">
                      {step.number}
                    </span>
                    <div className={`p-3 rounded-xl bg-gray-900 border border-white/5 ${step.color.split(' ')[3]}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="font-display font-semibold text-lg text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-16 p-6 md:p-8 rounded-2xl border border-gray-800/80 bg-gray-950/70 max-w-3xl mx-auto flex flex-col md:flex-row items-start md:items-center gap-6 justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl">
              <Smartphone className="w-6 h-6 sm:w-8 sm:h-8" />
            </div>
            <div>
              <h4 className="font-semibold text-white">Universal Device Compatibility</h4>
              <p className="text-sm text-gray-400 mt-1">
                Works perfectly on iPhones, Android smartphones, iPads, Macs, and Windows PCs.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-gray-900 px-4 py-2 rounded-xl border border-gray-800 text-xs text-gray-400 select-none self-stretch text-center justify-center">
            <Laptop className="w-4 h-4" />
            <span>Zero Installation Required</span>
          </div>
        </div>
      </div>
    </section>
  );
}
