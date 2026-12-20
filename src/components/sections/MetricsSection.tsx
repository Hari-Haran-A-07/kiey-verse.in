'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { COMPANY_METRICS } from '@/data/companyContent';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const MetricsSection: React.FC = () => {
  return (
    <section className="relative py-24 border-t border-white/[0.06] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Verified Impact"
          badgeColor="#A3E635"
          title="Engineered For"
          highlightedText="Measurable Scale."
          description="Verified executive track record and commitment to tailored results across talent and digital operations."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {COMPANY_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-8 rounded-3xl glass-panel glass-panel-hover border border-white/10 flex flex-col justify-between group relative overflow-hidden"
            >
              <div
                className="absolute top-0 right-0 w-32 h-32 blur-[60px] pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity"
                style={{ backgroundColor: metric.color }}
              />

              <div>
                <div className="flex items-baseline gap-1.5 mb-2">
                  <span className="text-4xl sm:text-5xl font-black font-display text-white tracking-tight">
                    {metric.value}
                  </span>
                  {metric.suffix && (
                    <span className="text-lg font-bold font-display" style={{ color: metric.color }}>
                      {metric.suffix}
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold font-display text-white mb-1">
                  {metric.label}
                </h3>
                <p className="text-xs text-dark-400 font-medium mb-4">
                  {metric.sublabel}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.06] text-xs text-dark-400">
                {metric.description}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
