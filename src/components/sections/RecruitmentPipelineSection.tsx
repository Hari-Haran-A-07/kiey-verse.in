'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  FileCheck, Search, ShieldCheck, UserCheck, Award, TrendingUp, 
  ArrowRight, Users, CheckCircle2, Zap 
} from 'lucide-react';
import { RECRUITMENT_WORKFLOW, SERVICES } from '@/data/companyContent';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useContactPrefill } from '@/context/ContactContext';

export const RecruitmentPipelineSection: React.FC = () => {
  const contactContext = useContactPrefill();
  const getIcon = (iconName: string, className: string) => {
    switch (iconName) {
      case 'FileCheck': return <FileCheck className={className} />;
      case 'Search': return <Search className={className} />;
      case 'ShieldCheck': return <ShieldCheck className={className} />;
      case 'UserCheck': return <UserCheck className={className} />;
      case 'Award': return <Award className={className} />;
      default: return <TrendingUp className={className} />;
    }
  };

  return (
    <section id="recruitment" className="relative py-28 border-t border-white/[0.06] overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute top-1/3 left-10 w-[500px] h-[500px] bg-brand-purple/10 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Talent Resourcing"
          badgeColor="#A100FF"
          title="Engineered Recruitment"
          highlightedText="Workflow."
          description="A 6-stage talent pipeline engineered to connect high-impact professionals with fast-growing enterprises with speed, rigor, and zero dropouts."
        />

        {/* 6-Stage Visual Workflow Pipeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {RECRUITMENT_WORKFLOW.map((step, idx) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="p-8 rounded-3xl glass-panel glass-panel-hover border border-white/10 flex flex-col justify-between relative overflow-hidden group"
            >
              {/* Subtle top color glow */}
              <div
                className="absolute top-0 right-0 w-32 h-32 blur-[60px] pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity"
                style={{ backgroundColor: step.color }}
              />

              <div>
                <div className="flex items-center justify-between mb-6">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center border shadow-inner"
                    style={{
                      backgroundColor: `${step.color}18`,
                      borderColor: `${step.color}45`,
                      color: step.color,
                    }}
                  >
                    {getIcon(step.icon, "w-6 h-6")}
                  </div>
                  <span
                    className="font-mono text-2xl font-black opacity-40 group-hover:opacity-100 transition-opacity"
                    style={{ color: step.color }}
                  >
                    {step.step}
                  </span>
                </div>

                <h4 className="text-xl font-bold font-display text-white mb-3">
                  {step.title}
                </h4>

                <p className="text-dark-400 text-sm leading-relaxed mb-6">
                  {step.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex items-center gap-2 text-xs text-dark-300 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" style={{ color: step.color }} />
                <span>{step.detail}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Recruitment Capabilities Banner */}
        <div className="mt-12 p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-dark-900 via-dark-900 to-dark-950 border border-brand-purple/30 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-mono uppercase tracking-widest text-brand-purple font-bold">
              Comprehensive Staffing Models
            </span>
            <h4 className="text-2xl sm:text-3xl font-black font-display text-white">
              Need IT, Non-IT, or Bulk Staffing at Scale?
            </h4>
            <p className="text-dark-400 text-sm max-w-xl">
              From individual niche technical specialists to bulk regional recruitment drives, our dedicated talent team manages vetting, compliance, and onboarding.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              contactContext?.selectAndScrollToContact({
                service: SERVICES[0].title,
              })
            }
            className="px-8 py-4 rounded-full text-sm font-bold text-white bg-gradient-to-r from-brand-purple to-brand-violet hover:shadow-xl hover:shadow-brand-purple/30 transition-all flex items-center gap-2 shrink-0 hover:scale-105"
          >
            <span>Find The Right Talent</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
