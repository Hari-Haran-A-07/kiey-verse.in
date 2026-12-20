'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Search, Compass, Rocket, Activity, Maximize2, 
  ArrowRight, ShieldCheck, CheckCircle2, Sparkles 
} from 'lucide-react';
import { STRATEGIC_FRAMEWORK, ENGAGEMENT_MODELS, SERVICES } from '@/data/companyContent';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useContactPrefill } from '@/context/ContactContext';

export const BusinessConsultationSection: React.FC = () => {
  const contactContext = useContactPrefill();
  const getIcon = (iconName: string, className: string) => {
    switch (iconName) {
      case 'Search': return <Search className={className} />;
      case 'Compass': return <Compass className={className} />;
      case 'Rocket': return <Rocket className={className} />;
      case 'Activity': return <Activity className={className} />;
      default: return <Maximize2 className={className} />;
    }
  };

  return (
    <section id="consulting" className="relative py-28 border-t border-white/[0.06] overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 right-10 w-[500px] h-[500px] bg-brand-orange/10 blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Strategic Advisory"
          badgeColor="#FF6B35"
          title="Turn Challenges Into"
          highlightedText="Growth Opportunities."
          description="A 5-phase strategic framework guiding founders and leaders from initial diagnostic to sustainable compounding scale."
        />

        {/* 5-Phase Strategic Framework */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-12 mb-20">
          {STRATEGIC_FRAMEWORK.map((step, idx) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="p-6 rounded-3xl glass-panel glass-panel-hover border border-white/10 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-orange">
                    {step.step}
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-brand-orange/15 border border-brand-orange/30 flex items-center justify-center text-brand-orange">
                    {getIcon(step.icon, "w-4 h-4")}
                  </div>
                </div>

                <h4 className="text-lg font-bold font-display text-white mb-2">
                  {step.title}
                </h4>

                <p className="text-dark-400 text-xs leading-relaxed mb-4">
                  {step.description}
                </p>
              </div>

              <div className="pt-3 border-t border-white/[0.06] text-[11px] text-dark-300 font-mono">
                {step.deliverable}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Solutions & Engagement Models: Direct Paid vs Barter Model */}
        <div className="mt-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-brand-cyan font-bold block mb-2">
              Flexible Engagement Frameworks
            </span>
            <h3 className="text-3xl sm:text-4xl font-black font-display text-white">
              Tailored Solutions For Every Stage
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ENGAGEMENT_MODELS.map((model, idx) => (
              <motion.div
                key={model.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="p-8 sm:p-10 rounded-3xl bg-dark-900 border border-white/10 shadow-2xl relative overflow-hidden flex flex-col justify-between group"
              >
                <div
                  className="absolute top-0 right-0 w-64 h-64 blur-[90px] pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity"
                  style={{ backgroundColor: model.color }}
                />

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="px-3.5 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider border"
                      style={{
                        backgroundColor: `${model.color}15`,
                        borderColor: `${model.color}40`,
                        color: model.color,
                      }}
                    >
                      {model.badge}
                    </span>
                  </div>

                  <h4 className="text-2xl sm:text-3xl font-black font-display text-white mb-3">
                    {model.title}
                  </h4>

                  <p className="text-dark-300 text-sm leading-relaxed mb-6">
                    {model.tagline}
                  </p>

                  <div className="space-y-3 mb-8">
                    {model.features.map((feat) => (
                      <div key={feat} className="flex items-center gap-2.5 text-xs sm:text-sm text-dark-200">
                        <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: model.color }} />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-white/[0.08] flex flex-col gap-4">
                  <p className="text-xs text-dark-400 italic">
                    {model.highlight}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      contactContext?.selectAndScrollToContact({
                        service: SERVICES[3].title,
                        engagementModel:
                          model.id === 'barter-model'
                            ? 'Mutual Growth Barter Model'
                            : 'Direct Paid Solutions',
                      })
                    }
                    className="w-full py-3.5 rounded-full text-center text-xs font-bold text-white transition-all shadow-lg hover:scale-[1.02]"
                    style={{ backgroundColor: model.color }}
                  >
                    Select This Engagement Model
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
