'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Linkedin, Sparkles, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { LEADERS, COMPANY_INFO } from '@/data/companyContent';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getAssetPath } from '@/lib/utils';

export const LeadershipSection: React.FC = () => {
  return (
    <section id="leadership" className="relative py-28 border-t border-white/[0.06] overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-brand-magenta/5 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Leadership"
          badgeColor="#EC4899"
          title="People Behind"
          highlightedText="The Vision."
          description="Founded by two passionate women entrepreneurs from different states of India, uniting close to a decade of combined mastery in HR, Legal, SEO, and Digital Growth."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mt-12">
          {LEADERS.map((leader, idx) => (
            <motion.div
              key={leader.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: idx * 0.15 }}
              className="group rounded-3xl p-8 glass-panel glass-panel-hover border border-white/10 flex flex-col justify-between relative overflow-hidden"
            >
              {/* Top ambient color glow */}
              <div
                className="absolute top-0 right-0 w-64 h-64 blur-[80px] pointer-events-none transition-opacity opacity-20 group-hover:opacity-40"
                style={{ backgroundColor: leader.accentColor }}
              />

              <div>
                {/* Header with portrait and titles */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-6">
                  <div
                    className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden p-1 border shadow-xl shrink-0"
                    style={{ borderColor: `${leader.accentColor}60` }}
                  >
                    <Image
                      src={getAssetPath(leader.image)}
                      alt={`${leader.name} - ${leader.role}`}
                      width={200}
                      height={200}
                      className="object-cover w-full h-full object-top rounded-xl group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="flex flex-col">
                    <span
                      className="text-xs font-mono font-bold uppercase tracking-wider mb-1"
                      style={{ color: leader.accentColor }}
                    >
                      {leader.role}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black font-display text-white">
                      {leader.name}
                    </h3>
                    <p className="text-xs text-dark-400 font-medium mt-1">
                      {leader.title}
                    </p>
                  </div>
                </div>

                {/* Quote Box */}
                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] mb-6">
                  <p className="text-xs sm:text-sm text-dark-300 italic">
                    "{leader.quote}"
                  </p>
                </div>

                {/* Bio */}
                <p className="text-dark-300 text-sm leading-relaxed mb-6">
                  {leader.bio}
                </p>

                {/* Capabilities */}
                <div className="space-y-2 mb-6">
                  {leader.specializations.slice(0, 3).map((spec) => (
                    <div key={spec} className="flex items-center gap-2 text-xs text-dark-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-lime shrink-0" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer */}
              <div className="pt-6 border-t border-white/[0.08] flex items-center justify-between">
                <span className="text-[11px] font-mono text-dark-400">
                  KIEY VERSE Executive Board
                </span>
                <a
                  href={leader.linkedin || COMPANY_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-brand-purple transition-colors"
                >
                  <span>LinkedIn Profile</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
