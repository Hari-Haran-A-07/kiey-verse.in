'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQS } from '@/data/companyContent';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cn } from '@/lib/utils';

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="relative py-28 border-t border-white/[0.06] overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-brand-cyan/8 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Common Questions"
          badgeColor="#06B6D4"
          title="Frequently Asked"
          highlightedText="Questions."
          description="Clear answers on how KIEY VERSE executes staffing, digital growth engines, and flexible partnership models."
        />

        <div className="mt-12 space-y-4">
          {FAQS.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            const buttonId = `${item.id}-button`;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={cn(
                  'rounded-2xl border transition-colors overflow-hidden',
                  isOpen
                    ? 'bg-dark-900 border-brand-cyan/40 shadow-lg shadow-brand-cyan/5'
                    : 'bg-dark-900/60 border-white/[0.08] hover:border-white/20'
                )}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4"
                  >
                    <div className="flex items-start sm:items-center gap-3.5">
                      <span className="mt-0.5 sm:mt-0 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan shrink-0">
                        {item.category}
                      </span>
                      <span className="text-sm sm:text-base font-bold font-display text-white">
                        {item.question}
                      </span>
                    </div>

                    <ChevronDown
                      className={cn(
                        'w-5 h-5 text-dark-400 shrink-0 transition-transform duration-300',
                        isOpen && 'rotate-180 text-brand-cyan'
                      )}
                    />
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-dark-300 leading-relaxed border-t border-white/[0.06]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 flex items-center justify-center gap-2 text-xs text-dark-400">
          <HelpCircle className="w-4 h-4 text-brand-cyan" />
          <span>Have a specific requirement not covered above?</span>
          <a href="#contact" className="text-brand-cyan font-semibold hover:underline">
            Ask our team directly
          </a>
        </div>
      </div>
    </section>
  );
};
