import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Layers, ShieldCheck } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SERVICES, ENGAGEMENT_MODELS } from '@/data/companyContent';
import { generateOgMeta, generatePageTitle } from '@/lib/seo';

export const metadata: Metadata = {
  title: generatePageTitle('Services & Capabilities'),
  description:
    'Explore KIEY VERSE capabilities across recruitment, performance digital marketing, skill development, business consultation, web engineering, and brand strategy.',
  alternates: {
    canonical: 'https://kieyverse.in/services',
  },
  openGraph: generateOgMeta({
    title: generatePageTitle('Services & Capabilities'),
    description:
      'Six integrated human capital and digital growth capabilities built for startups and enterprises across India.',
    url: 'https://kieyverse.in/services',
  }),
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-dark-950 text-foreground flex flex-col">
      <Navbar />

      <main id="main-content" className="flex-1 pt-32 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dark-900 border border-brand-purple/30 text-xs font-mono text-brand-purple uppercase tracking-wider mb-4">
              Enterprise Capabilities
            </div>
            <h1 className="text-3xl sm:text-5xl font-black font-display text-white mb-4">
              Integrated Talent &amp; Digital Growth Services
            </h1>
            <p className="text-dark-300 text-base max-w-3xl leading-relaxed">
              Every engagement combines pre-vetted human capability with performance-engineered digital execution across India.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="p-8 rounded-3xl bg-dark-900/90 border border-white/10 flex flex-col justify-between relative overflow-hidden"
              >
                <div
                  className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-[80px] pointer-events-none opacity-25"
                  style={{ backgroundColor: service.color }}
                />

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="text-xs font-mono font-bold uppercase tracking-wider"
                      style={{ color: service.color }}
                    >
                      Domain {service.number}
                    </span>
                    <span className="text-[11px] font-mono text-dark-400">
                      {service.colorName} Track
                    </span>
                  </div>

                  <h2 className="text-2xl font-black font-display text-white mb-2">
                    {service.title}
                  </h2>
                  <p className="text-sm font-medium text-dark-200 mb-3">{service.tagline}</p>
                  <p className="text-xs sm:text-sm text-dark-400 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <h3 className="text-xs font-mono uppercase tracking-wider text-dark-400 font-bold mb-3">
                    Capabilities
                  </h3>
                  <ul className="space-y-2 mb-6">
                    {service.capabilities.map((cap) => (
                      <li key={cap} className="flex items-center gap-2 text-xs text-dark-200">
                        <CheckCircle2
                          className="w-3.5 h-3.5 shrink-0"
                          style={{ color: service.color }}
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>

                  <h3 className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-dark-400 font-bold mb-2.5">
                    <Layers className="w-3.5 h-3.5" style={{ color: service.color }} />
                    <span>Deliverables</span>
                  </h3>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {service.deliverables.map((del) => (
                      <span
                        key={del}
                        className="px-2.5 py-1 rounded-full bg-dark-950 border border-white/10 text-[11px] text-dark-300"
                      >
                        {del}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/[0.08] space-y-4">
                  <div className="flex items-start gap-2 text-xs text-dark-300">
                    <ShieldCheck
                      className="w-4 h-4 shrink-0 mt-0.5"
                      style={{ color: service.color }}
                    />
                    <span>{service.businessValue}</span>
                  </div>

                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-white hover:underline"
                    style={{ color: service.color }}
                  >
                    <span>Discuss {service.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <section className="p-8 rounded-3xl bg-dark-900 border border-white/10 mb-12">
            <h2 className="text-xl sm:text-2xl font-black font-display text-white mb-6">
              Flexible Engagement Frameworks
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ENGAGEMENT_MODELS.map((model) => (
                <div
                  key={model.id}
                  className="p-6 rounded-2xl bg-dark-950 border border-white/[0.08]"
                >
                  <span
                    className="text-[11px] font-mono font-bold uppercase tracking-wider"
                    style={{ color: model.color }}
                  >
                    {model.badge}
                  </span>
                  <h3 className="text-lg font-bold font-display text-white mt-1 mb-2">
                    {model.title}
                  </h3>
                  <p className="text-xs text-dark-400 leading-relaxed mb-3">{model.tagline}</p>
                  <p className="text-xs text-dark-300 italic">{model.highlight}</p>
                </div>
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
              href="/about"
              className="text-sm text-brand-purple hover:text-purple-300 transition-colors"
            >
              About KIEY VERSE →
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
