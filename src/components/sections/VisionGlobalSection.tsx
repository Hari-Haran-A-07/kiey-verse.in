'use client';

import React, { useId } from 'react';
import { motion } from 'framer-motion';
import { Globe, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '@/data/companyContent';

export const VisionGlobalSection: React.FC = () => {
  const globeGradientId = useId();
  return (
    <section id="vision" className="relative py-32 border-t border-white/[0.06] overflow-hidden bg-dark-950">
      {/* Immersive world network background light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-gradient-to-r from-brand-purple/15 via-brand-violet/10 to-brand-blue/15 blur-[180px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-violet/15 border border-brand-violet/40 text-brand-violet text-xs font-mono font-bold uppercase tracking-wider mb-6"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Vision 2026 & Beyond</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-black font-display text-white tracking-tight leading-tight mb-8"
          >
            Think Beyond Today.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-lg sm:text-2xl text-dark-200 font-light leading-relaxed max-w-3xl mx-auto"
          >
            "{COMPANY_INFO.expansionVision}"
          </motion.p>
        </div>

        {/* Global Network Map Canvas / Interactive Grid */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="p-8 sm:p-12 rounded-3xl bg-dark-900/80 border border-white/10 shadow-2xl relative overflow-hidden"
        >
          {/* Subtle World Map SVG Geometry */}
          <div className="relative h-64 sm:h-80 w-full flex items-center justify-center">
            {/* SVG Connecting Arcs */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 1000 320"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id={globeGradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#A100FF" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.8" />
                </linearGradient>
              </defs>

              {/* Connecting Global Arcs from Madurai HQ (500, 160) to regional/global nodes */}
              <path
                d="M 500,160 Q 375,70 250,80"
                fill="none"
                stroke={`url(#${globeGradientId})`}
                strokeWidth="1.5"
                strokeDasharray="4 4"
                className="animate-pulse"
              />
              <path
                d="M 500,160 Q 625,70 750,80"
                fill="none"
                stroke={`url(#${globeGradientId})`}
                strokeWidth="1.5"
                strokeDasharray="4 4"
                className="animate-pulse"
              />
              <path
                d="M 500,160 Q 500,235 450,285"
                fill="none"
                stroke={`url(#${globeGradientId})`}
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
            </svg>

            {/* Hub Node: Madurai HQ */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <div className="relative">
                <div className="w-5 h-5 rounded-full bg-brand-purple animate-ping opacity-75" />
                <div className="absolute inset-0 w-5 h-5 rounded-full bg-brand-purple flex items-center justify-center text-white text-[10px] font-bold">
                  •
                </div>
              </div>
              <div className="mt-2 px-3 py-1 rounded-full bg-dark-950 border border-brand-purple/50 text-[11px] font-mono font-bold text-white shadow-xl">
                HQ: Madurai, South India
              </div>
            </div>

            {/* Hub Node: Pan India Hubs */}
            <div className="absolute top-1/4 left-1/4 flex flex-col items-center">
              <div className="w-3 h-3 rounded-full bg-brand-cyan animate-pulse" />
              <div className="mt-1 px-2.5 py-0.5 rounded-full bg-dark-950/80 border border-white/10 text-[10px] font-mono text-dark-300">
                Pan-India Networks
              </div>
            </div>

            {/* Hub Node: Global Corridors */}
            <div className="absolute top-1/4 right-1/4 flex flex-col items-center">
              <div className="w-3 h-3 rounded-full bg-brand-violet animate-pulse" />
              <div className="mt-1 px-2.5 py-0.5 rounded-full bg-dark-950/80 border border-white/10 text-[10px] font-mono text-dark-300">
                Global Expansion Corridors
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <div>
              <h3 className="text-lg font-bold font-display text-white">
                Fostering Long-Term Value-Driven Partnerships
              </h3>
              <p className="text-dark-400 text-xs mt-1">
                Built on mutual trust, transparent governance, and relentless focus on measurable impact.
              </p>
            </div>

            <a
              href="#contact"
              className="px-8 py-3.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-brand-purple via-brand-violet to-brand-blue shadow-lg shadow-brand-purple/20 hover:scale-105 transition-all flex items-center gap-2 shrink-0"
            >
              <span>Join Our Global Network</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
