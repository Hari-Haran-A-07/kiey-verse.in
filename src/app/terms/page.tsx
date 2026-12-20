import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { COMPANY_INFO } from '@/data/companyContent';

export const metadata: Metadata = {
  title: 'Terms of Service | KIEY VERSE',
  description:
    'Terms and conditions for using KIEY VERSE services - Manpower & Digital Growth Partner.',
  alternates: {
    canonical: 'https://kieyverse.in/terms',
  },
};

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-dark-950 text-foreground flex flex-col">
      <Navbar />

      <main id="main-content" className="flex-1 pt-32 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dark-900 border border-brand-purple/30 text-xs font-mono text-brand-purple uppercase tracking-wider mb-4">
              Legal
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold font-display text-white mb-4">
              Terms of Service
            </h1>
            <p className="text-dark-400 text-sm">Last updated: December 14, 2026</p>
          </div>

          {/* Content */}
          <div className="space-y-8 text-sm">
            <section>
              <h2 className="text-xl font-bold text-white mb-3">1. Acceptance of Terms</h2>
              <p className="text-dark-300 leading-relaxed">
                By accessing and using the KIEY VERSE website (kieyverse.in) and our services, you
                agree to be bound by these Terms of Service. If you do not agree with any part of
                these terms, you may not use our services.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">2. Services</h2>
              <p className="text-dark-300 leading-relaxed">
                KIEY VERSE provides manpower resourcing, digital marketing, skill development,
                business consultation, web development, and brand strategy services. Specific
                service terms and deliverables are defined in individual engagement agreements
                between KIEY VERSE and clients.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">3. Engagement Models</h2>
              <p className="text-dark-300 leading-relaxed">
                We operate under two engagement models: Direct Paid Enterprise Services and Mutual
                Growth Barter Model. The specific terms, pricing, deliverables, and timelines are
                established in a written agreement or proposal shared with each client.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">4. Intellectual Property</h2>
              <p className="text-dark-300 leading-relaxed">
                All content on this website, including text, graphics, logos, and code, is the
                property of KIEY VERSE and protected by applicable intellectual property laws. You
                may not reproduce, distribute, or create derivative works without our prior written
                consent.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">5. Confidentiality</h2>
              <p className="text-dark-300 leading-relaxed">
                Both parties agree to maintain the confidentiality of any proprietary information
                shared during the course of engagement. NDA terms may apply for specific enterprise
                engagements.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">6. Limitation of Liability</h2>
              <p className="text-dark-300 leading-relaxed">
                KIEY VERSE shall not be liable for any indirect, incidental, or consequential
                damages arising from the use of our website or services. Our total liability is
                limited to the amounts paid by you for the specific services rendered.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">7. Governing Law</h2>
              <p className="text-dark-300 leading-relaxed">
                These terms are governed by the laws of India. Any disputes shall be subject to the
                exclusive jurisdiction of the courts in Madurai, Tamil Nadu.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">8. Contact</h2>
              <p className="text-dark-300 leading-relaxed">
                For questions regarding these Terms of Service, please contact us at:{' '}
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-brand-purple hover:text-purple-300 transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </p>
            </section>
          </div>

          {/* Back link */}
          <div className="mt-16 pt-8 border-t border-white/[0.08] flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-dark-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <Link
              href="/privacy"
              className="text-sm text-brand-purple hover:text-purple-300 transition-colors"
            >
              Privacy Policy →
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
