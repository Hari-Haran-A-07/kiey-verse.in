'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Quote, Linkedin, ShieldCheck, Sparkles, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { LEADERS, COMPANY_INFO } from '@/data/companyContent';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getAssetPath } from '@/lib/utils';

export const CEOSpotlightSection: React.FC = () => {
  const ceo = LEADERS[0]; // Vijayalakshmi

  return (
    <section className="relative py-28 border-t border-white/[0.06] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-10 w-[500px] h-[500px] bg-brand-purple/10 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Executive Spotlight"
          badgeColor="#A100FF"
          title="Leadership With"
          highlightedText="Purpose & Precision."
          description="A dedicated spotlight on executive leadership driving KIEY VERSE's vision, human talent systems, and digital growth."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mt-12">
          {/* Left Column: Official CEO Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 relative group"
          >
            {/* Multi-layered animated gradient frame */}
            <div className="relative rounded-3xl p-1.5 bg-gradient-to-br from-brand-purple via-brand-violet to-brand-blue/40 shadow-2xl shadow-brand-purple/20 group-hover:shadow-brand-purple/40 transition-all duration-500">
              <div className="relative rounded-[22px] overflow-hidden bg-dark-950 aspect-[4/5] flex items-center justify-center">
                <Image
                  src={getAssetPath(ceo.image)}
                  alt={`${ceo.name} - ${ceo.role}`}
                  width={600}
                  height={750}
                  className="object-cover w-full h-full object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                  priority
                />

                {/* Gradient vignette overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-transparent to-transparent opacity-80" />

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-dark-900/80 backdrop-blur-md border border-white/10 flex items-center justify-between">
                  <div>
                    <h4 className="text-lg font-black font-display text-white">{ceo.name}</h4>
                    <p className="text-xs text-brand-purple font-semibold">{ceo.role}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-brand-purple/20 border border-brand-purple/40 text-[11px] font-mono text-purple-200">
                      Cofounder
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Ambient floating badge */}
            <div className="absolute -bottom-5 -right-5 p-4 rounded-2xl bg-dark-900/90 border border-brand-purple/40 backdrop-blur-xl shadow-xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-purple/20 flex items-center justify-center text-brand-purple">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-white">10+ Years Combined</div>
                <div className="text-[10px] text-dark-400">SEO, Marketing & Talent</div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Verified Leadership Bio & Strategy */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 flex flex-col"
          >
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-brand-purple font-bold mb-3">
              <ShieldCheck className="w-4 h-4 text-brand-purple" />
              <span>Verified Executive Profile</span>
            </div>

            <h3 className="text-3xl sm:text-4xl font-black font-display text-white tracking-tight mb-2">
              {ceo.name}
            </h3>
            <p className="text-base text-brand-cyan font-semibold mb-6">
              {ceo.role} • {ceo.title}
            </p>

            {/* CEO Quote Block */}
            <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-brand-purple/10 via-dark-900 to-dark-900 border border-brand-purple/30 mb-8">
              <Quote className="w-8 h-8 text-brand-purple/40 mb-3" />
              <p className="text-white text-base sm:text-lg italic font-medium leading-relaxed">
                "{ceo.quote}"
              </p>
            </div>

            {/* Biography */}
            <p className="text-dark-300 text-base leading-relaxed mb-6">
              {ceo.bio}
            </p>

            {/* Specialization Pills */}
            <div className="mb-8">
              <span className="text-xs uppercase font-mono tracking-wider text-dark-400 block mb-3 font-semibold">
                Core Domains of Mastery:
              </span>
              <div className="flex flex-wrap gap-2.5">
                {ceo.specializations.map((spec) => (
                  <span
                    key={spec}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-dark-900 border border-white/10 text-xs text-dark-200"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-purple" />
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-white/[0.08]">
              <a
                href={COMPANY_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-dark-900 border border-white/15 hover:border-brand-purple/50 text-xs font-semibold text-white transition-all hover:bg-brand-purple/10"
              >
                <Linkedin className="w-4 h-4 text-brand-purple" />
                <span>Connect on LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-dark-400" />
              </a>

              <a
                href={`mailto:${COMPANY_INFO.email}?subject=Executive%20Inquiry%20for%20CEO%20Vijayalakshmi`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-brand-purple to-brand-violet text-xs font-semibold text-white shadow-lg shadow-brand-purple/20 hover:scale-[1.02] transition-all"
              >
                <span>Schedule Executive Consultation</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
