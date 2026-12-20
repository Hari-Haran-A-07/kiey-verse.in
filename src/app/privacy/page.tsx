import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { COMPANY_INFO } from '@/data/companyContent';

export const metadata: Metadata = {
  title: 'Privacy Policy | KIEY VERSE',
  description:
    'Privacy policy for KIEY VERSE - Manpower & Digital Growth Partner. Learn how we collect, use, and protect your data.',
  alternates: {
    canonical: 'https://kieyverse.in/privacy',
  },
};

export default function PrivacyPolicy() {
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
              Privacy Policy
            </h1>
            <p className="text-dark-400 text-sm">Last updated: December 14, 2026</p>
          </div>

          {/* Content */}
          <div className="space-y-8 text-sm">
            <section>
              <h2 className="text-xl font-bold text-white mb-3">1. Information We Collect</h2>
              <p className="text-dark-300 leading-relaxed">
                When you use our contact form or engage with our services, we may collect your name,
                email address, phone number, and any information you provide in your message. We
                also automatically collect certain technical data such as browser type, device
                information, and IP address through standard web technologies.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">2. How We Use Your Information</h2>
              <p className="text-dark-300 leading-relaxed">
                We use the information collected to respond to your inquiries, provide our manpower
                and digital marketing services, improve our website experience, and communicate
                relevant updates about our services. We do not sell or rent your personal
                information to third parties.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">3. Data Security</h2>
              <p className="text-dark-300 leading-relaxed">
                We implement appropriate technical and organizational measures to protect your
                personal data against unauthorized access, alteration, disclosure, or destruction.
                While we strive to protect your information, no method of transmission over the
                internet is 100% secure.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">4. Cookies & Analytics</h2>
              <p className="text-dark-300 leading-relaxed">
                Our website may use cookies and similar technologies to enhance your browsing
                experience and gather analytics data. You can control cookie settings through your
                browser preferences.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">5. Third-Party Links</h2>
              <p className="text-dark-300 leading-relaxed">
                Our website may contain links to third-party websites such as LinkedIn and
                Instagram. We are not responsible for the privacy practices of these external sites.
                We encourage you to review their privacy policies.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">6. Your Rights</h2>
              <p className="text-dark-300 leading-relaxed">
                You have the right to access, correct, or request deletion of your personal data. To
                exercise these rights, please contact us at{' '}
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-brand-purple hover:text-purple-300 transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">7. Contact Us</h2>
              <p className="text-dark-300 leading-relaxed">
                If you have questions about this Privacy Policy, please contact us at:{' '}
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
              href="/terms"
              className="text-sm text-brand-purple hover:text-purple-300 transition-colors"
            >
              Terms of Service →
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
