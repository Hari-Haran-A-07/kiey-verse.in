import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Globe, MapPin, Target, Zap } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { COMPANY_INFO, COMPANY_METRICS, LEADERS } from '@/data/companyContent';
import { generateOgMeta, generatePageTitle } from '@/lib/seo';
import { getAssetPath } from '@/lib/utils';

export const metadata: Metadata = {
  title: generatePageTitle('About Us & Leadership'),
  description:
    'Learn about KIEY VERSE, founded by Vijayalakshmi and Easwary, bridging skilled manpower resourcing and modern digital growth across India.',
  alternates: {
    canonical: 'https://kieyverse.in/about',
  },
  openGraph: generateOgMeta({
    title: generatePageTitle('About Us & Leadership'),
    description: COMPANY_INFO.narrativeRight,
    url: 'https://kieyverse.in/about',
  }),
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-dark-950 text-foreground flex flex-col">
      <Navbar />

      <main id="main-content" className="flex-1 pt-32 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dark-900 border border-brand-cyan/30 text-xs font-mono text-brand-cyan uppercase tracking-wider mb-4">
              Company Story
            </div>
            <h1 className="text-3xl sm:text-5xl font-black font-display text-white mb-4">
              {COMPANY_INFO.narrativeLeft}
            </h1>
            <p className="text-dark-200 text-base sm:text-lg max-w-3xl leading-relaxed mb-4">
              {COMPANY_INFO.narrativeRight}
            </p>
            <p className="text-dark-400 text-sm max-w-3xl leading-relaxed">
              {COMPANY_INFO.narrativeStory}
            </p>
          </div>

          {/* Mission & Vision Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
            <div className="p-8 rounded-3xl bg-dark-900 border border-white/10">
              <div className="w-11 h-11 rounded-xl bg-brand-purple/15 border border-brand-purple/30 flex items-center justify-center text-brand-purple mb-4">
                <Target className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono uppercase tracking-wider text-brand-purple font-bold">
                Mission
              </span>
              <h2 className="text-xl font-bold font-display text-white mt-1 mb-2">
                {COMPANY_INFO.mission}
              </h2>
              <p className="text-xs sm:text-sm text-dark-400 leading-relaxed">
                Headquartered in {COMPANY_INFO.location}, we deliver pre-vetted human capital and measurable digital growth systems across India.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-dark-900 border border-white/10">
              <div className="w-11 h-11 rounded-xl bg-brand-cyan/15 border border-brand-cyan/30 flex items-center justify-center text-brand-cyan mb-4">
                <Globe className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono uppercase tracking-wider text-brand-cyan font-bold">
                Expansion Vision
              </span>
              <h2 className="text-xl font-bold font-display text-white mt-1 mb-2">
                {COMPANY_INFO.expansionVision}
              </h2>
              <p className="text-xs sm:text-sm text-dark-400 leading-relaxed flex items-center gap-2">
                <Zap className="w-4 h-4 text-brand-lime shrink-0" />
                <span>{COMPANY_INFO.drive}</span>
              </p>
            </div>
          </div>

          {/* Metrics Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
            {COMPANY_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="p-6 rounded-2xl bg-dark-900/70 border border-white/[0.08]"
              >
                <div className="text-3xl font-black font-display text-white mb-1">
                  {metric.value}{' '}
                  {metric.suffix && (
                    <span className="text-sm font-bold" style={{ color: metric.color }}>
                      {metric.suffix}
                    </span>
                  )}
                </div>
                <div className="text-sm font-bold text-white mb-1">{metric.label}</div>
                <div className="text-xs text-dark-400">{metric.sublabel}</div>
              </div>
            ))}
          </div>

          {/* Executive Leadership */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-black font-display text-white mb-8">
              Executive Leadership
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {LEADERS.map((leader) => (
                <article
                  key={leader.id}
                  className="p-8 rounded-3xl bg-dark-900 border border-white/10 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-5 mb-6">
                      <div
                        className="w-24 h-24 rounded-2xl overflow-hidden border p-1 shrink-0"
                        style={{ borderColor: `${leader.accentColor}60` }}
                      >
                        <Image
                          src={getAssetPath(leader.image)}
                          alt={`${leader.name} - ${leader.role}`}
                          width={160}
                          height={160}
                          className="object-cover object-top w-full h-full rounded-xl"
                        />
                      </div>
                      <div>
                        <span
                          className="text-xs font-mono font-bold uppercase tracking-wider"
                          style={{ color: leader.accentColor }}
                        >
                          {leader.role}
                        </span>
                        <h3 className="text-2xl font-black font-display text-white">
                          {leader.name}
                        </h3>
                        <p className="text-xs text-dark-400">{leader.title}</p>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-dark-300 leading-relaxed mb-5">
                      {leader.bio}
                    </p>

                    <div className="space-y-2 mb-6">
                      {leader.specializations.map((spec) => (
                        <div key={spec} className="flex items-center gap-2 text-xs text-dark-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-brand-lime shrink-0" />
                          <span>{spec}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs">
                    <span className="text-dark-400 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-brand-purple" />
                      Madurai, Tamil Nadu
                    </span>
                    <a
                      href={leader.linkedin || COMPANY_INFO.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-white hover:text-brand-purple transition-colors"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <div className="pt-8 border-t border-white/[0.08] flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-dark-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <Link
              href="/services"
              className="text-sm text-brand-purple hover:text-purple-300 transition-colors"
            >
              Explore Services →
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
