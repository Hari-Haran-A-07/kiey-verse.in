'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Handshake, Building, Award, CheckCircle } from 'lucide-react';
import { TRUST_PARTNERS } from '@/data/companyContent';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const ClientsPartnersSection: React.FC = () => {
  return (
    <section id="clients" className="relative py-24 border-t border-white/[0.06] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Trust & Ecosystem"
          badgeColor="#06B6D4"
          title="Clients &"
          highlightedText="Partners."
          description="People and organizations who personify the ambition and qualities that make our collaborations a success story."
        />

        {/* Continuous Moving Logo/Partner Rail */}
        <div className="mt-10 relative overflow-hidden py-4">
          <div className="flex gap-6 w-max animate-marquee hover:[animation-play-state:paused]">
            {[...TRUST_PARTNERS, ...TRUST_PARTNERS].map((partner, idx) => (
              <div
                key={idx}
                className="px-8 py-5 rounded-2xl bg-dark-900/60 border border-white/[0.08] backdrop-blur-md flex items-center gap-4 hover:border-brand-cyan/50 hover:bg-dark-900 transition-all group shrink-0"
              >
                <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-dark-400 group-hover:text-brand-cyan group-hover:border-brand-cyan/40 transition-colors">
                  <Building className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-bold font-display text-dark-200 group-hover:text-white transition-colors">
                    {partner.name}
                  </div>
                  <div className="text-[10px] font-mono text-dark-500 uppercase tracking-wider">
                    {partner.category} Collaboration
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Confidentiality & NDA Commitment Card */}
        <div className="mt-12 p-6 rounded-2xl bg-dark-900/40 border border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-brand-cyan shrink-0" />
            <span className="text-xs text-dark-300">
              Strict Non-Disclosure & Enterprise Data Privacy protection maintained for all recruitment and marketing accounts.
            </span>
          </div>
          <span className="text-xs font-mono text-brand-cyan shrink-0 font-semibold">
            100% Confidential Execution
          </span>
        </div>
      </div>
    </section>
  );
};
