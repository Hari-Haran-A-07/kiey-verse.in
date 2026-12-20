'use client';

import React from 'react';
import { ContactProvider } from '@/context/ContactContext';
import { BackgroundCanvas } from '@/components/background/BackgroundCanvas';
import { ScrollProgress } from '@/components/ui/ScrollProgress';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutStorySection } from '@/components/sections/AboutStorySection';
import { CEOSpotlightSection } from '@/components/sections/CEOSpotlightSection';
import { LeadershipSection } from '@/components/sections/LeadershipSection';
import { ServicesEcosystemSection } from '@/components/sections/ServicesEcosystemSection';
import { RecruitmentPipelineSection } from '@/components/sections/RecruitmentPipelineSection';
import { DigitalGrowthEngineSection } from '@/components/sections/DigitalGrowthEngineSection';
import { SkillDevelopmentSection } from '@/components/sections/SkillDevelopmentSection';
import { BusinessConsultationSection } from '@/components/sections/BusinessConsultationSection';
import { IndustriesSection } from '@/components/sections/IndustriesSection';
import { ClientsPartnersSection } from '@/components/sections/ClientsPartnersSection';
import { VisionGlobalSection } from '@/components/sections/VisionGlobalSection';
import { MetricsSection } from '@/components/sections/MetricsSection';
import { InsightsSection } from '@/components/sections/InsightsSection';
import { FAQSection } from '@/components/sections/FAQSection';
import { ContactSection } from '@/components/sections/ContactSection';

export default function HomePage() {
  return (
    <ContactProvider>
      <main id="main-content" className="relative min-h-screen bg-dark-950 text-foreground overflow-x-hidden selection:bg-brand-purple selection:text-white">
      {/* Global Intelligent Animated Background Canvas */}
      <BackgroundCanvas />

      {/* Viewport Scroll Progress & Back-to-Top Action */}
      <ScrollProgress />

      {/* Sticky Enterprise Navigation */}
      <Navbar />

      {/* Sections Flow */}
      <div className="relative z-10">
        {/* 1. Cinematic Hero with Dynamic Ecosystem */}
        <HeroSection />

        {/* 2. Editorial About / Manifesto Narrative */}
        <AboutStorySection />

        {/* 3. Dedicated Official CEO Spotlight */}
        <CEOSpotlightSection />

        {/* 4. Complete Leadership Board (Vijayalakshmi & Easwary) */}
        <LeadershipSection />

        {/* 5. Interactive Services Ecosystem & Capability Map */}
        <ServicesEcosystemSection />

        {/* 6. Recruitment Pipeline & Staffing Models */}
        <RecruitmentPipelineSection />

        {/* 7. Digital Growth Engine & Performance Channels */}
        <DigitalGrowthEngineSection />

        {/* 8. Skill Development Pathways */}
        <SkillDevelopmentSection />

        {/* 9. Strategic Business Consultation & Engagement Models */}
        <BusinessConsultationSection />

        {/* 10. Industries We Serve (Horizontal Slider) */}
        <IndustriesSection />

        {/* 11. Clients & Partner Trust Rail */}
        <ClientsPartnersSection />

        {/* 12. Cinematic Vision & Global Network */}
        <VisionGlobalSection />

        {/* 13. Verified Metrics & Impact Proofs */}
        <MetricsSection />

        {/* 14. Executive Insights & Thought Leadership */}
        <InsightsSection />

        {/* 15. Frequently Asked Questions */}
        <FAQSection />

        {/* 16. Dramatic High-Conversion Contact Desk */}
        <ContactSection />
      </div>

      {/* Grand Enterprise Footer */}
      <Footer />
      </main>
    </ContactProvider>
  );
}
