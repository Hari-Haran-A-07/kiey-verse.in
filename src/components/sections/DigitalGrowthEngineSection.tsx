'use client';

import React, { useId, useState } from 'react';
import { 
  BarChart3, Search, Share2, Target, 
  ArrowUpRight, CheckCircle2 
} from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cn } from '@/lib/utils';

const CHANNELS = [
  {
    id: "lead-gen",
    name: "Lead Generation Engines",
    icon: Target,
    color: "#06B6D4",
    stat: "High-Intent B2B/B2C Leads",
    desc: "Precision multi-stage funnels targeting decision-makers with tailored value propositions and qualification gates.",
    points: ["Automated Qualification", "CRM Integration", "Zero-Spam Verification", "Attribution Tracking"]
  },
  {
    id: "performance-ads",
    name: "Performance Ads (Meta & Google)",
    icon: BarChart3,
    color: "#2563EB",
    stat: "Optimized ROAS & CAC",
    desc: "Hyper-targeted ad creatives and bidding architectures tuned for maximum return on ad spend across Google Search, Display, and Meta.",
    points: ["A/B Creative Testing", "Audience Retargeting", "Conversion API Setup", "Budget Calibration"]
  },
  {
    id: "seo",
    name: "Technical & Strategic SEO",
    icon: Search,
    color: "#A100FF",
    stat: "Sustainable Organic Reach",
    desc: "Comprehensive on-page, off-page, technical architecture, and content velocity strategies that capture competitive keywords.",
    points: ["Core Web Vitals Tuning", "Intent Keyword Mapping", "Authority Link Architecture", "Local & Pan-India SEO"]
  },
  {
    id: "smm",
    name: "Social Media & Brand Growth",
    icon: Share2,
    color: "#EC4899",
    stat: "Authority & Community",
    desc: "Engaging omnichannel content calendars and brand narratives that position your organization as an indisputable industry leader.",
    points: ["Strategic Video/Reels", "Thought Leadership Posts", "Community Nurturing", "Influencer Collaborations"]
  }
];

export const DigitalGrowthEngineSection: React.FC = () => {
  const [activeChannelId, setActiveChannelId] = useState(CHANNELS[0].id);
  const gradientId = useId();
  const activeChannel = CHANNELS.find((c) => c.id === activeChannelId) || CHANNELS[0];

  return (
    <section id="digital" className="relative py-28 border-t border-white/[0.06] overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-brand-cyan/10 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Digital Engine"
          badgeColor="#06B6D4"
          title="Data-Driven Digital Growth"
          highlightedText="Architecture."
          description="High-converting marketing engines, search authority, and performance advertising engineered to scale qualified pipeline predictably."
        />

        {/* Visualized Growth Engine Console */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mt-12">
          {/* Left Column: Channel Selectors */}
          <div
            role="tablist"
            aria-label="Digital Growth Channels"
            className="lg:col-span-5 flex flex-col gap-3"
          >
            {CHANNELS.map((ch) => {
              const isActive = ch.id === activeChannelId;
              const Icon = ch.icon;
              return (
                <button
                  key={ch.id}
                  id={`channel-tab-${ch.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`channel-panel-${ch.id}`}
                  onClick={() => setActiveChannelId(ch.id)}
                  className={cn(
                    "text-left p-5 rounded-2xl border transition-all duration-300 flex items-center justify-between group",
                    isActive
                      ? "bg-dark-900 border-white/20 shadow-xl"
                      : "bg-dark-950/40 border-white/[0.06] hover:bg-dark-900/60 hover:border-white/10"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: isActive ? `${ch.color}20` : 'rgba(255, 255, 255, 0.04)',
                        color: isActive ? ch.color : '#A3A3A3',
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className={cn("text-sm font-bold font-display", isActive ? "text-white" : "text-dark-300 group-hover:text-white")}>
                        {ch.name}
                      </div>
                      <div className="text-xs text-dark-500">{ch.stat}</div>
                    </div>
                  </div>
                  <ArrowUpRight className={cn("w-4 h-4 transition-transform", isActive ? "text-white translate-x-0.5 -translate-y-0.5" : "text-dark-500")} />
                </button>
              );
            })}
          </div>

          {/* Right Column: Interactive Engine Visualizer & Live Graph */}
          <div className="lg:col-span-7">
            <div
              id={`channel-panel-${activeChannel.id}`}
              role="tabpanel"
              aria-labelledby={`channel-tab-${activeChannel.id}`}
              className="h-full p-8 sm:p-10 rounded-3xl bg-dark-900 border border-white/10 shadow-2xl relative overflow-hidden flex flex-col justify-between"
            >
              {/* Internal ambient glow */}
              <div
                className="absolute top-0 right-0 w-72 h-72 rounded-full blur-[100px] pointer-events-none opacity-25"
                style={{ backgroundColor: activeChannel.color }}
              />

              <div>
                {/* Visualizer Top Bar */}
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-6">
                  <div className="flex items-center gap-2 text-xs font-mono text-dark-400">
                    <span className="w-2 h-2 rounded-full animate-ping" style={{ backgroundColor: activeChannel.color }} />
                    <span>Real-Time Engine Metric Topology</span>
                  </div>
                  <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-white">
                    Active System
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black font-display text-white mb-2">
                  {activeChannel.name}
                </h3>
                <p className="text-dark-300 text-sm leading-relaxed mb-6">
                  {activeChannel.desc}
                </p>

                {/* Animated Simulated Trajectory Graph */}
                <div className="p-6 rounded-2xl bg-dark-950 border border-white/[0.08] mb-6 relative overflow-hidden">
                  <div className="flex items-center justify-between text-xs font-mono text-dark-400 mb-4">
                    <span>Performance Trajectory (Conceptual)</span>
                    <span className="text-brand-lime font-bold">+184% Growth Velocity</span>
                  </div>

                  {/* SVG Chart Visualization */}
                  <div className="h-28 w-full relative flex items-end">
                    <svg className="w-full h-full overflow-visible" viewBox="0 0 400 100" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor={activeChannel.color} stopOpacity="0.4" />
                          <stop offset="100%" stopColor={activeChannel.color} stopOpacity="0.0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M 0,90 Q 80,85 140,55 T 260,35 T 400,10 L 400,100 L 0,100 Z"
                        fill={`url(#${gradientId})`}
                      />
                      <path
                        d="M 0,90 Q 80,85 140,55 T 260,35 T 400,10"
                        fill="none"
                        stroke={activeChannel.color}
                        strokeWidth="3"
                      />
                    </svg>
                  </div>
                </div>

                {/* Key Deliverable Points */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeChannel.points.map((pt) => (
                    <div key={pt} className="flex items-center gap-2 text-xs text-dark-300">
                      <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: activeChannel.color }} />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Action */}
              <div className="pt-6 border-t border-white/[0.08] mt-6 flex items-center justify-between">
                <span className="text-xs text-dark-400 font-mono">Tailored to your target CAC & ROAS</span>
                <a
                  href="#contact"
                  className="px-5 py-2.5 rounded-full text-xs font-bold text-white transition-all hover:scale-105"
                  style={{ backgroundColor: activeChannel.color }}
                >
                  Scale This Channel
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
