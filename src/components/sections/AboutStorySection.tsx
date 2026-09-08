'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Target, Zap, Shield, Sparkles, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '@/data/companyContent';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const AboutStorySection: React.FC = () => {
  return (
    <section id="about" className="relative py-28 border-t border-white/[0.06] overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-brand-cyan/5 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Company Overview"
          badgeColor="#06B6D4"
          title="Bridging Human Potential With"
          highlightedText="Digital Acceleration."
          description="Discover the passion, multidisciplinary expertise, and executive vision driving KIEY VERSE across India."
        />

        {/* Editorial Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mt-12">
          {/* Left: Oversized Statement */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-dark-900 to-dark-950 border border-white/10 relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-48 h-48 bg-brand-cyan/10 blur-[60px] pointer-events-none" />
              
              <span className="text-xs font-mono uppercase tracking-widest text-brand-cyan font-bold mb-4 block">
                Foundational Manifesto
              </span>

              <h3 className="text-4xl sm:text-5xl font-black font-display text-white leading-tight mb-6">
                People. <br />
                <span className="text-brand-cyan">Digital.</span> <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-purple to-brand-pink">Growth.</span>
              </h3>

              <p className="text-dark-300 text-sm leading-relaxed mb-8">
                {COMPANY_INFO.narrativeStory}
              </p>

              <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/[0.08]">
                <div className="p-3 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
                  <div className="text-2xl font-black font-display text-brand-cyan">10+</div>
                  <div className="text-xs text-dark-400 mt-0.5">Years Combined Domain Experience</div>
                </div>
                <div className="p-3 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
                  <div className="text-2xl font-black font-display text-brand-purple">Pan-India</div>
                  <div className="text-xs text-dark-400 mt-0.5">Regional Client Coverage</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Mission, Drive & Strategic Pillars */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            {/* Mission Card */}
            <div className="p-8 rounded-3xl glass-panel glass-panel-hover flex flex-col sm:flex-row items-start gap-6 relative overflow-hidden">
              <div className="w-14 h-14 rounded-2xl bg-brand-purple/15 border border-brand-purple/40 flex items-center justify-center shrink-0 text-brand-purple">
                <Target className="w-7 h-7" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-brand-purple font-bold">
                  Our Mission
                </span>
                <h4 className="text-xl font-bold font-display text-white mt-1 mb-2">
                  {COMPANY_INFO.mission}
                </h4>
                <p className="text-dark-400 text-sm leading-relaxed">
                  We engineer tailored talent acquisition pipelines and bespoke digital marketing systems that ensure modern organizations never stall on human capability or market reach.
                </p>
              </div>
            </div>

            {/* Drive & Execution Card */}
            <div className="p-8 rounded-3xl glass-panel glass-panel-hover flex flex-col sm:flex-row items-start gap-6 relative overflow-hidden">
              <div className="w-14 h-14 rounded-2xl bg-brand-cyan/15 border border-brand-cyan/40 flex items-center justify-center shrink-0 text-brand-cyan">
                <Zap className="w-7 h-7" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-brand-cyan font-bold">
                  Our Drive & Philosophy
                </span>
                <h4 className="text-xl font-bold font-display text-white mt-1 mb-2">
                  {COMPANY_INFO.drive}
                </h4>
                <p className="text-dark-400 text-sm leading-relaxed">
                  We believe true business compounding stems from disciplined execution, transparent governance, and custom-engineered solutions rather than cookie-cutter templates.
                </p>
              </div>
            </div>

            {/* Verification Checklist */}
            <div className="p-6 rounded-2xl bg-dark-900/60 border border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-lime shrink-0" />
                <span className="text-xs text-dark-300 font-medium">Pre-Vetted Technical & Non-IT Talent</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-lime shrink-0" />
                <span className="text-xs text-dark-300 font-medium">Data-Backed Lead Generation Campaigns</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-lime shrink-0" />
                <span className="text-xs text-dark-300 font-medium">Direct Paid & Mutual Barter Models</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-lime shrink-0" />
                <span className="text-xs text-dark-300 font-medium">Full HR, Legal & SEO Compliance</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
