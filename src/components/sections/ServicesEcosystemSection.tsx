'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, TrendingUp, GraduationCap, Compass, Code2, Sparkles, 
  ArrowRight, CheckCircle2, ChevronRight, Layers, ShieldCheck
} from 'lucide-react';
import { SERVICES } from '@/data/companyContent';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cn } from '@/lib/utils';
import { useContactPrefill } from '@/context/ContactContext';

export const ServicesEcosystemSection: React.FC = () => {
  const [activeServiceId, setActiveServiceId] = useState(SERVICES[0].id);
  const contactContext = useContactPrefill();

  const activeService = SERVICES.find((s) => s.id === activeServiceId) || SERVICES[0];

  const getIcon = (iconName: string, className: string) => {
    switch (iconName) {
      case 'Users': return <Users className={className} />;
      case 'TrendingUp': return <TrendingUp className={className} />;
      case 'GraduationCap': return <GraduationCap className={className} />;
      case 'Compass': return <Compass className={className} />;
      case 'Code2': return <Code2 className={className} />;
      default: return <Sparkles className={className} />;
    }
  };

  return (
    <section id="services" className="relative py-28 border-t border-white/[0.06] overflow-hidden">
      {/* Dynamic ambient color light tied to active service */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] blur-[180px] pointer-events-none transition-colors duration-700 opacity-20"
        style={{ backgroundColor: activeService.color }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Enterprise Capabilities"
          badgeColor={activeService.color}
          title="Interactive Service"
          highlightedText="Ecosystem."
          description="Explore our six core operational disciplines engineered to empower talent, optimize marketing, and scale digital infrastructure."
        />

        {/* Interactive Capability Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-12">
          {/* Left Column: Interactive Service Selector Tabs */}
          <div
            role="tablist"
            aria-label="KIEY VERSE Core Services"
            className="lg:col-span-5 flex flex-col gap-3"
          >
            {SERVICES.map((service) => {
              const isActive = service.id === activeServiceId;
              return (
                <button
                  key={service.id}
                  id={`service-tab-${service.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`service-panel-${service.id}`}
                  onClick={() => setActiveServiceId(service.id)}
                  onMouseEnter={() => setActiveServiceId(service.id)}
                  className={cn(
                    "text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 flex items-center justify-between group relative overflow-hidden",
                    isActive
                      ? "bg-dark-900 border-white/20 shadow-xl"
                      : "bg-dark-950/40 border-white/[0.06] hover:bg-dark-900/60 hover:border-white/10"
                  )}
                >
                  {/* Left Accent Bar on Active */}
                  {isActive && (
                    <motion.div
                      layoutId="activeServiceBar"
                      className="absolute left-0 top-0 bottom-0 w-1.5"
                      style={{ backgroundColor: service.color }}
                    />
                  )}

                  <div className="flex items-center gap-4 pl-2">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center font-mono font-bold text-xs shrink-0 transition-colors"
                      style={{
                        backgroundColor: isActive ? `${service.color}25` : 'rgba(255, 255, 255, 0.05)',
                        color: isActive ? service.color : '#A3A3A3',
                        border: `1px solid ${isActive ? service.color : 'rgba(255, 255, 255, 0.08)'}`,
                      }}
                    >
                      {service.number}
                    </div>

                    <div className="flex flex-col">
                      <span className={cn(
                        "text-base font-bold font-display transition-colors",
                        isActive ? "text-white" : "text-dark-300 group-hover:text-white"
                      )}>
                        {service.title}
                      </span>
                      <span className="text-xs text-dark-500 line-clamp-1">
                        {service.tagline}
                      </span>
                    </div>
                  </div>

                  <div
                    className={cn(
                      "w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all",
                      isActive ? "text-white" : "text-dark-500 group-hover:text-dark-300"
                    )}
                    style={{ backgroundColor: isActive ? `${service.color}30` : 'transparent' }}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Deep-Dive Interactive Capability Card */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                id={`service-panel-${activeService.id}`}
                role="tabpanel"
                aria-labelledby={`service-tab-${activeService.id}`}
                initial={{ opacity: 0, y: 15, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -15, scale: 0.98 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="p-8 sm:p-10 rounded-3xl bg-dark-900 border border-white/10 shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[540px]"
              >
                {/* Background ambient glow */}
                <div
                  className="absolute -top-12 -right-12 w-60 h-60 rounded-full blur-[90px] pointer-events-none opacity-30"
                  style={{ backgroundColor: activeService.color }}
                />

                <div>
                  {/* Category Header */}
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-6 mb-6">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center border shadow-inner"
                        style={{
                          backgroundColor: `${activeService.color}20`,
                          borderColor: `${activeService.color}50`,
                          color: activeService.color,
                        }}
                      >
                        {getIcon(activeService.icon, "w-6 h-6")}
                      </div>
                      <div>
                        <span
                          className="text-xs font-mono font-bold uppercase tracking-wider block"
                          style={{ color: activeService.color }}
                        >
                          Domain {activeService.number}
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-black font-display text-white">
                          {activeService.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="text-white text-base sm:text-lg font-medium leading-relaxed mb-4">
                    {activeService.tagline}
                  </p>
                  <p className="text-dark-300 text-sm leading-relaxed mb-8">
                    {activeService.description}
                  </p>

                  {/* Capabilities List */}
                  <div className="mb-6">
                    <h4 className="text-xs font-mono uppercase tracking-widest text-dark-400 font-bold mb-4">
                      Core Key Capabilities:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {activeService.capabilities.map((cap) => (
                        <div
                          key={cap}
                          className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-center gap-2.5 text-xs text-dark-200"
                        >
                          <CheckCircle2
                            className="w-4 h-4 shrink-0"
                            style={{ color: activeService.color }}
                          />
                          <span>{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Key Deliverables */}
                  {activeService.deliverables.length > 0 && (
                    <div className="mb-6">
                      <h4 className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-dark-400 font-bold mb-3">
                        <Layers className="w-3.5 h-3.5" style={{ color: activeService.color }} />
                        <span>Key Deliverables:</span>
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {activeService.deliverables.map((item) => (
                          <span
                            key={item}
                            className="px-3 py-1 rounded-full text-[11px] font-medium bg-dark-950 border border-white/10 text-dark-200"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Business Value Proposition */}
                  <div
                    className="p-4 rounded-2xl border mb-6"
                    style={{
                      backgroundColor: `${activeService.color}08`,
                      borderColor: `${activeService.color}30`,
                    }}
                  >
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider mb-1" style={{ color: activeService.color }}>
                      <ShieldCheck className="w-4 h-4" />
                      <span>Enterprise Business Value</span>
                    </div>
                    <p className="text-xs sm:text-sm text-dark-300">
                      {activeService.businessValue}
                    </p>
                  </div>
                </div>

                {/* Bottom CTA */}
                <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
                  <span className="text-xs text-dark-400">
                    Ready to deploy this capability?
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      contactContext?.selectAndScrollToContact({
                        service: activeService.title,
                      })
                    }
                    className="w-full sm:w-auto px-6 py-3 rounded-full text-xs font-bold text-white flex items-center justify-center gap-2 transition-transform hover:scale-105 shadow-lg"
                    style={{ backgroundColor: activeService.color }}
                  >
                    <span>Request Service Consultation</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
