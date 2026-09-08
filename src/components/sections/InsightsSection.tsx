'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, Clock, Tag } from 'lucide-react';
import { THOUGHT_INSIGHTS } from '@/data/companyContent';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const InsightsSection: React.FC = () => {
  return (
    <section id="insights" className="relative py-28 border-t border-white/[0.06] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Executive Perspectives"
          badgeColor="#EC4899"
          title="Thought Leadership &"
          highlightedText="Insights."
          description="Strategic viewpoints on talent acquisition dynamics, high-converting digital marketing, and enterprise scale."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {THOUGHT_INSIGHTS.map((insight, idx) => (
            <motion.div
              key={insight.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              className="p-8 rounded-3xl glass-panel glass-panel-hover border border-white/10 flex flex-col justify-between group relative overflow-hidden"
            >
              <div
                className="absolute top-0 right-0 w-32 h-32 blur-[60px] pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity"
                style={{ backgroundColor: insight.color }}
              />

              <div>
                <div className="flex items-center justify-between mb-4 text-xs">
                  <span
                    className="px-2.5 py-1 rounded-full font-mono font-bold uppercase tracking-wider border"
                    style={{
                      backgroundColor: `${insight.color}15`,
                      borderColor: `${insight.color}35`,
                      color: insight.color,
                    }}
                  >
                    {insight.category}
                  </span>
                  <span className="flex items-center gap-1 text-dark-500 font-mono text-[11px]">
                    <Clock className="w-3 h-3" />
                    {insight.readTime}
                  </span>
                </div>

                <h4 className="text-xl font-bold font-display text-white group-hover:text-brand-purple transition-colors mb-3 leading-snug">
                  {insight.title}
                </h4>

                <p className="text-dark-400 text-xs sm:text-sm leading-relaxed mb-6">
                  {insight.summary}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {insight.tags.map((tag) => (
                    <span key={tag} className="text-[10px] px-2 py-0.5 rounded-md bg-white/[0.03] text-dark-400 border border-white/[0.04]">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs text-dark-400">
                <span>{insight.date}</span>
                <span className="inline-flex items-center gap-1 font-bold text-white group-hover:text-brand-purple transition-colors">
                  <span>Read Article</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
