'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { 
  Rocket, Factory, Car, GraduationCap, ShoppingBag, Building2, 
  ArrowRight, CheckCircle2, ChevronLeft, ChevronRight 
} from 'lucide-react';
import { INDUSTRIES } from '@/data/companyContent';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useContactPrefill } from '@/context/ContactContext';

export const IndustriesSection: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const contactContext = useContactPrefill();
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener('resize', updateScrollButtons, { passive: true });
    return () => window.removeEventListener('resize', updateScrollButtons);
  }, [updateScrollButtons]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -380 : 380;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const getIcon = (iconName: string, className: string) => {
    switch (iconName) {
      case 'Rocket': return <Rocket className={className} />;
      case 'Factory': return <Factory className={className} />;
      case 'Car': return <Car className={className} />;
      case 'GraduationCap': return <GraduationCap className={className} />;
      case 'ShoppingBag': return <ShoppingBag className={className} />;
      default: return <Building2 className={className} />;
    }
  };

  return (
    <section id="industries" className="relative py-28 border-t border-white/[0.06] overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-10 w-[500px] h-[500px] bg-brand-violet/10 blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <SectionHeading
            badge="Vertical Expertise"
            badgeColor="#7C3AED"
            title="Industries We"
            highlightedText="Serve."
            description="Despite being a young and agile company, KIEY VERSE rapidly collaborates with ambitious clients across multiple vertical industries in India."
            align="left"
            className="mb-0 max-w-2xl"
          />

          {/* Slider Arrows */}
          <div className="flex items-center gap-3 mt-6 md:mt-0">
            <button
              type="button"
              onClick={() => scroll('left')}
              disabled={!canScrollLeft}
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-dark-900 border border-white/10 flex items-center justify-center text-white hover:border-brand-violet/50 hover:bg-brand-violet/10 transition-all disabled:opacity-35 disabled:cursor-not-allowed"
              aria-label="Previous Industry"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scroll('right')}
              disabled={!canScrollRight}
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-dark-900 border border-white/10 flex items-center justify-center text-white hover:border-brand-violet/50 hover:bg-brand-violet/10 transition-all disabled:opacity-35 disabled:cursor-not-allowed"
              aria-label="Next Industry"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Scrolling Industry Cards */}
        <div
          ref={scrollContainerRef}
          onScroll={updateScrollButtons}
          className="flex gap-6 overflow-x-auto pb-8 pt-2 scrollbar-none snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {INDUSTRIES.map((ind, idx) => (
            <motion.div
              key={ind.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="min-w-[300px] sm:min-w-[360px] max-w-[360px] snap-start p-8 rounded-3xl glass-panel glass-panel-hover border border-white/10 flex flex-col justify-between group relative overflow-hidden shrink-0"
            >
              {/* Dynamic top ambient glow */}
              <div
                className="absolute top-0 right-0 w-40 h-40 blur-[70px] pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity"
                style={{ backgroundColor: ind.color }}
              />

              <div>
                <div className="flex items-center justify-between mb-6">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center border shadow-inner"
                    style={{
                      backgroundColor: `${ind.color}15`,
                      borderColor: `${ind.color}40`,
                      color: ind.color,
                    }}
                  >
                    {getIcon(ind.icon, "w-6 h-6")}
                  </div>

                  <span
                    className="text-[11px] font-mono px-2.5 py-1 rounded-full border"
                    style={{
                      backgroundColor: `${ind.color}10`,
                      borderColor: `${ind.color}30`,
                      color: ind.color,
                    }}
                  >
                    {ind.metrics}
                  </span>
                </div>

                <h4 className="text-2xl font-bold font-display text-white mb-2">
                  {ind.name}
                </h4>
                <p className="text-xs text-brand-purple font-semibold mb-3">
                  {ind.tagline}
                </p>

                <p className="text-dark-400 text-sm leading-relaxed mb-6">
                  {ind.description}
                </p>

                {/* Capabilities */}
                <div className="space-y-2 mb-6">
                  {ind.capabilities.map((cap) => (
                    <div key={cap} className="flex items-center gap-2 text-xs text-dark-300">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: ind.color }} />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
                <span className="text-xs text-dark-400">Industry Track</span>
                <button
                  type="button"
                  onClick={() =>
                    contactContext?.selectAndScrollToContact({
                      note: `Interested in KIEY VERSE solutions for the ${ind.name} sector.`,
                    })
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-white group-hover:text-brand-purple transition-colors"
                >
                  <span>Inquire Sector</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
