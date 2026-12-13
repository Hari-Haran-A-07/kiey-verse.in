'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUp, Mail, Linkedin, Instagram, MapPin } from 'lucide-react';
import { COMPANY_INFO, NAV_LINKS, SERVICES, INDUSTRIES } from '@/data/companyContent';
import { getAssetPath } from '@/lib/utils';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-dark-950 border-t border-white/[0.08] pt-20 pb-12 overflow-hidden z-10">
      {/* Ambient background glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-purple/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-blue/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16 border-b border-white/[0.06]">
          {/* Brand Manifesto */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-dark-900 border border-white/10 p-1.5 flex items-center justify-center">
                <Image src={getAssetPath('/logo.png')} alt="KIEY VERSE" width={36} height={36} className="object-contain" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black text-xl tracking-wider text-white">
                  KIEY VERSE
                </span>
                <span className="text-[10px] tracking-widest uppercase text-brand-purple font-semibold">
                  Manpower & Digital Growth Partner
                </span>
              </div>
            </div>

            <p className="text-dark-400 text-sm leading-relaxed max-w-sm">
              Connecting high-caliber talent with ambitious organizations while architecting high-ROI digital engines that transform enterprises across India and globally.
            </p>

            <div className="flex flex-col gap-2.5 text-xs text-dark-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand-purple" />
                <span>Madurai, Tamil Nadu, India • Serving Pan-India</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-cyan" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white transition-colors">
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={COMPANY_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-dark-900 border border-white/10 flex items-center justify-center text-dark-300 hover:text-white hover:border-brand-purple/60 hover:bg-brand-purple/10 transition-all"
                aria-label="KIEY VERSE LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={COMPANY_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-dark-900 border border-white/10 flex items-center justify-center text-dark-300 hover:text-white hover:border-brand-magenta/60 hover:bg-brand-magenta/10 transition-all"
                aria-label="KIEY VERSE Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-white mb-4">
              Company
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm text-dark-400">
              {NAV_LINKS.slice(0, 6).map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href.startsWith('#') ? `/${link.href}` : link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Taxonomy */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-white mb-4">
              Capabilities
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm text-dark-400">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link href="/#services" className="hover:text-white transition-colors">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries Served */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-white mb-4">
              Industries
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm text-dark-400">
              {INDUSTRIES.map((ind) => (
                <li key={ind.id}>
                  <Link href="/#industries" className="hover:text-white transition-colors">
                    {ind.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-dark-500">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
            <span>© {COMPANY_INFO.copyrightYear} {COMPANY_INFO.name}. All rights reserved.</span>
            <span className="hidden sm:inline">•</span>
            <Link href="/privacy" className="text-dark-400 hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="/terms" className="text-dark-400 hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-dark-900 border border-white/10 text-dark-300 hover:text-white hover:border-brand-purple/40 transition-all"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
