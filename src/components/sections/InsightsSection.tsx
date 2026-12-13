'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, BookOpen, Clock, X, CheckCircle2 } from 'lucide-react';
import { THOUGHT_INSIGHTS } from '@/data/companyContent';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { InsightItem } from '@/types';

export const InsightsSection: React.FC = () => {
  const [selectedInsight, setSelectedInsight] = useState<InsightItem | null>(null);

  useEffect(() => {
    if (!selectedInsight) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedInsight(null);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedInsight]);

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
            <motion.article
              key={insight.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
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

                <h3 className="text-xl font-bold font-display text-white group-hover:text-brand-purple transition-colors mb-3 leading-snug">
                  {insight.title}
                </h3>

                <p className="text-dark-400 text-xs sm:text-sm leading-relaxed mb-6">
                  {insight.summary}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {insight.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] px-2 py-0.5 rounded-md bg-white/[0.03] text-dark-400 border border-white/[0.04]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs text-dark-400">
                <span>{insight.date}</span>
                <button
                  type="button"
                  onClick={() => setSelectedInsight(insight)}
                  className="inline-flex items-center gap-1 font-bold text-white hover:text-brand-purple transition-colors"
                  aria-label={`Read article: ${insight.title}`}
                >
                  <span>Read Article</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {selectedInsight && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedInsight(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="insight-modal-title"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl bg-dark-900 border border-white/15 p-6 sm:p-10 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedInsight(null)}
                aria-label="Close article"
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-dark-950 border border-white/10 flex items-center justify-center text-dark-300 hover:text-white hover:border-white/30 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex flex-wrap items-center gap-3 mb-4 text-xs">
                <span
                  className="px-3 py-1 rounded-full font-mono font-bold uppercase tracking-wider border"
                  style={{
                    backgroundColor: `${selectedInsight.color}15`,
                    borderColor: `${selectedInsight.color}40`,
                    color: selectedInsight.color,
                  }}
                >
                  {selectedInsight.category}
                </span>
                <span className="flex items-center gap-1 text-dark-400 font-mono">
                  <Clock className="w-3.5 h-3.5" />
                  {selectedInsight.readTime}
                </span>
                <span className="text-dark-500 font-mono">{selectedInsight.date}</span>
              </div>

              <h3
                id="insight-modal-title"
                className="text-2xl sm:text-3xl font-black font-display text-white leading-tight mb-4 pr-8"
              >
                {selectedInsight.title}
              </h3>

              <p className="text-dark-300 text-sm sm:text-base leading-relaxed mb-6 pb-6 border-b border-white/[0.08]">
                {selectedInsight.summary}
              </p>

              {selectedInsight.content && selectedInsight.content.length > 0 && (
                <div className="space-y-4 mb-6">
                  {selectedInsight.content.map((paragraph, i) => (
                    <p key={i} className="text-dark-300 text-sm leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              )}

              {selectedInsight.highlights && selectedInsight.highlights.length > 0 && (
                <div className="p-5 rounded-2xl bg-dark-950 border border-white/[0.08] mb-6">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white font-bold mb-3">
                    <BookOpen className="w-4 h-4" style={{ color: selectedInsight.color }} />
                    <span>Executive Key Takeaways</span>
                  </div>
                  <ul className="space-y-2.5">
                    {selectedInsight.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-dark-300">
                        <CheckCircle2
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{ color: selectedInsight.color }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {selectedInsight.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-2.5 py-0.5 rounded-md bg-white/[0.04] text-dark-300 border border-white/[0.06]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <a
                  href="#contact"
                  onClick={() => setSelectedInsight(null)}
                  className="px-6 py-2.5 rounded-full text-xs font-bold text-white transition-transform hover:scale-105 shrink-0 inline-flex items-center gap-1.5"
                  style={{ backgroundColor: selectedInsight.color }}
                >
                  <span>Discuss This Strategy</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
