'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, Terminal, Layers, UserCheck, Award, 
  ArrowRight, CheckCircle2, Sparkles 
} from 'lucide-react';
import { LEARNING_PATHWAY } from '@/data/companyContent';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const SkillDevelopmentSection: React.FC = () => {
  const getIcon = (iconName: string, className: string) => {
    switch (iconName) {
      case 'BookOpen': return <BookOpen className={className} />;
      case 'Terminal': return <Terminal className={className} />;
      case 'Layers': return <Layers className={className} />;
      case 'UserCheck': return <UserCheck className={className} />;
      default: return <Award className={className} />;
    }
  };

  return (
    <section id="skills" className="relative py-28 border-t border-white/[0.06] overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-brand-lime/10 blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Skill Development"
          badgeColor="#A3E635"
          title="Build Skills."
          highlightedText="Build Careers."
          description="Industry-aligned training and placement-focused learning pathways designed to transform ambition into day-one enterprise competence."
        />

        {/* 5-Step Learning Pathway Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-12">
          {LEARNING_PATHWAY.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="p-6 rounded-3xl glass-panel glass-panel-hover border border-white/10 flex flex-col justify-between group relative overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-brand-lime/15 border border-brand-lime/30 text-brand-lime">
                    {item.badge}
                  </span>
                  <span className="font-mono text-xl font-bold text-dark-500">
                    {item.step}
                  </span>
                </div>

                <div className="w-10 h-10 rounded-xl bg-brand-lime/15 border border-brand-lime/30 flex items-center justify-center text-brand-lime mb-4">
                  {getIcon(item.icon, "w-5 h-5")}
                </div>

                <h4 className="text-lg font-bold font-display text-white mb-2">
                  {item.title}
                </h4>

                <p className="text-dark-400 text-xs leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-white/[0.06] flex items-center gap-1.5 text-[11px] text-brand-lime font-medium">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Placement Ready</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
