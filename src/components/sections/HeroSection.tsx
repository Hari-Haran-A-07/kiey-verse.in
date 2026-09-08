'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronDown, Sparkles, ArrowUpRight, Zap } from 'lucide-react';
import { COMPANY_INFO } from '@/data/companyContent';

const DYNAMIC_WORDS = [
  { word: "Talent", color: "#A100FF" },
  { word: "Technology", color: "#2563EB" },
  { word: "Digital Growth", color: "#06B6D4" },
  { word: "Innovation", color: "#7C3AED" },
  { word: "Transformation", color: "#EC4899" },
  { word: "Execution", color: "#A3E635" },
];

export const HeroSection: React.FC = () => {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % DYNAMIC_WORDS.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const currentDynamic = DYNAMIC_WORDS[wordIndex];

  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-28 sm:pt-32 pb-16 sm:pb-20 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-brand-purple/10 blur-[160px] pointer-events-none rounded-full" />
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-brand-blue/10 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Editorial Headline & Messaging */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Enterprise Tag */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 px-3.5 sm:px-4 py-1.5 rounded-full bg-dark-900/80 border border-brand-purple/30 backdrop-blur-md mb-6 sm:mb-8 shadow-lg shadow-brand-purple/5"
            >
              <span className="w-2 h-2 rounded-full bg-brand-purple animate-ping" />
              <span className="text-[11px] sm:text-xs font-mono font-semibold tracking-wider text-purple-200 uppercase">
                {COMPANY_INFO.tagline}
              </span>
            </motion.div>

            {/* Oversized Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-3xl xs:text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.12] sm:leading-[1.08] font-display mb-6"
            >
              Empowering Business. <br />
              Enabling People. <br />
              Creating{" "}
              <span className="relative inline-block min-w-[200px] sm:min-w-[360px]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentDynamic.word}
                    initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="inline-block bg-clip-text text-transparent font-black"
                    style={{
                      backgroundImage: `linear-gradient(135deg, #FFFFFF 10%, ${currentDynamic.color} 100%)`,
                    }}
                  >
                    {currentDynamic.word}.
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-sm sm:text-lg text-dark-300 font-normal leading-relaxed max-w-2xl mb-8 sm:mb-10"
            >
              Connecting high-caliber human talent with ambitious organizations, while engineering high-conversion digital ecosystems that drive predictable enterprise growth.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto"
            >
              <Link
                href="#services"
                className="px-7 sm:px-8 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-brand-purple via-brand-violet to-brand-blue hover:shadow-xl hover:shadow-brand-purple/25 transition-all duration-300 flex items-center justify-center gap-2 group hover:scale-[1.02]"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="#contact"
                className="px-7 sm:px-8 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm font-bold text-white bg-dark-900/90 border border-white/15 hover:border-white/30 hover:bg-white/[0.06] backdrop-blur-md transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                <span>Work With Us</span>
                <ArrowUpRight className="w-4 h-4 text-dark-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </Link>
            </motion.div>

            {/* Fast Stats Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-10 sm:mt-14 pt-6 sm:pt-8 border-t border-white/[0.08] w-full grid grid-cols-3 gap-4 sm:gap-6"
            >
              <div>
                <div className="text-xl sm:text-3xl font-extrabold font-display text-white">10+ <span className="text-brand-purple text-sm sm:text-lg">Yrs</span></div>
                <div className="text-[10px] sm:text-xs text-dark-400 font-medium">Leadership Mastery</div>
              </div>
              <div>
                <div className="text-xl sm:text-3xl font-extrabold font-display text-white">6+ <span className="text-brand-cyan text-sm sm:text-lg">Sectors</span></div>
                <div className="text-[10px] sm:text-xs text-dark-400 font-medium">Core Capabilities</div>
              </div>
              <div>
                <div className="text-xl sm:text-3xl font-extrabold font-display text-white">100% <span className="text-brand-lime text-sm sm:text-lg">Scale</span></div>
                <div className="text-[10px] sm:text-xs text-dark-400 font-medium">Tailored Execution</div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Abstract Interactive "Business Ecosystem" Visualization */}
          <div className="lg:col-span-5 relative flex items-center justify-center mt-6 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="relative w-full aspect-square max-w-[440px] rounded-3xl p-5 sm:p-6 glass-panel border border-white/10 overflow-hidden shadow-2xl flex flex-col justify-between"
            >
              {/* Internal ambient glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand-purple/10 via-brand-blue/5 to-transparent pointer-events-none" />

              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 sm:pb-4 relative z-10">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-brand-purple" />
                  <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-dark-300 font-semibold">
                    Enterprise Growth Engine
                  </span>
                </div>
                <span className="text-[10px] sm:text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan">
                  Active Topology
                </span>
              </div>

              {/* Interactive Node Graph */}
              <div className="relative flex-1 flex flex-col justify-center items-center py-4 sm:py-6">
                {/* SVG Connecting Lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="lineGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#A100FF" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#2563EB" stopOpacity="0.8" />
                    </linearGradient>
                    <linearGradient id="lineGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#2563EB" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.8" />
                    </linearGradient>
                  </defs>

                  <line x1="20%" y1="25%" x2="50%" y2="50%" stroke="url(#lineGrad1)" strokeWidth="1.5" strokeDasharray="3 3" />
                  <line x1="80%" y1="25%" x2="50%" y2="50%" stroke="url(#lineGrad1)" strokeWidth="1.5" strokeDasharray="3 3" />
                  <line x1="50%" y1="50%" x2="20%" y2="75%" stroke="url(#lineGrad2)" strokeWidth="1.5" strokeDasharray="3 3" />
                  <line x1="50%" y1="50%" x2="80%" y2="75%" stroke="url(#lineGrad2)" strokeWidth="1.5" strokeDasharray="3 3" />
                </svg>

                {/* Node 1: People */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-2 left-2 sm:top-4 sm:left-4 p-2.5 sm:p-3 rounded-2xl bg-dark-900 border border-brand-purple/40 shadow-lg shadow-brand-purple/10 flex items-center gap-2"
                >
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-brand-purple/20 flex items-center justify-center text-brand-purple font-bold text-xs">
                    01
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">People</div>
                    <div className="text-[9px] sm:text-[10px] text-dark-400">Human Capital</div>
                  </div>
                </motion.div>

                {/* Node 2: Talent */}
                <motion.div
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-2 right-2 sm:top-4 sm:right-4 p-2.5 sm:p-3 rounded-2xl bg-dark-900 border border-brand-violet/40 shadow-lg shadow-brand-violet/10 flex items-center gap-2"
                >
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-brand-violet/20 flex items-center justify-center text-brand-violet font-bold text-xs">
                    02
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">Talent</div>
                    <div className="text-[9px] sm:text-[10px] text-dark-400">Pre-Vetted</div>
                  </div>
                </motion.div>

                {/* Center Nexus Node: KIEY VERSE */}
                <motion.div
                  animate={{ scale: [1, 1.03, 1] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-20 p-4 sm:p-5 rounded-3xl bg-gradient-to-br from-dark-900 to-dark-950 border border-white/25 shadow-2xl shadow-brand-purple/30 text-center flex flex-col items-center max-w-[170px] sm:max-w-[190px]"
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-brand-purple/20 border border-brand-purple/50 flex items-center justify-center mb-2 shadow-inner">
                    <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-brand-purple" />
                  </div>
                  <span className="text-xs sm:text-sm font-black font-display text-white">KIEY VERSE</span>
                  <span className="text-[9px] sm:text-[10px] text-dark-300 uppercase tracking-widest mt-0.5">Nexus Engine</span>
                </motion.div>

                {/* Node 3: Technology */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 p-2.5 sm:p-3 rounded-2xl bg-dark-900 border border-brand-blue/40 shadow-lg shadow-brand-blue/10 flex items-center gap-2"
                >
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-brand-blue/20 flex items-center justify-center text-brand-blue font-bold text-xs">
                    03
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">Technology</div>
                    <div className="text-[9px] sm:text-[10px] text-dark-400">Modern Stacks</div>
                  </div>
                </motion.div>

                {/* Node 4: Digital Growth */}
                <motion.div
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="absolute bottom-2 right-2 sm:bottom-4 sm:right-4 p-2.5 sm:p-3 rounded-2xl bg-dark-900 border border-brand-cyan/40 shadow-lg shadow-brand-cyan/10 flex items-center gap-2"
                >
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-brand-cyan/20 flex items-center justify-center text-brand-cyan font-bold text-xs">
                    04
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">Growth</div>
                    <div className="text-[9px] sm:text-[10px] text-dark-400">Revenue Scale</div>
                  </div>
                </motion.div>
              </div>

              {/* Card Footer */}
              <div className="border-t border-white/[0.08] pt-2.5 sm:pt-3 flex items-center justify-between text-[10px] sm:text-[11px] text-dark-400 relative z-10">
                <span className="flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-brand-lime" />
                  Synchronized Ecosystem
                </span>
                <span className="text-white font-mono font-medium">100% Impact Driven</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 pointer-events-none opacity-60 hover:opacity-100 transition-opacity">
        <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-dark-400">Scroll to Explore</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-dark-400" />
        </motion.div>
      </div>
    </section>
  );
};
