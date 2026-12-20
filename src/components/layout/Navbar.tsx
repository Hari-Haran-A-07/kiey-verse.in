'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, COMPANY_INFO } from '@/data/companyContent';
import { cn, getAssetPath } from '@/lib/utils';
import { SkipToContent } from '@/components/ui/SkipToContent';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const pathname = usePathname();
  const isHome = pathname === '/' || pathname === '';

  const resolveHref = (href: string) =>
    !isHome && href.startsWith('#') ? `/${href}` : href;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      if (!isHome) {
        setActiveSection('');
        return;
      }

      // Determine active section
      const sections = NAV_LINKS.map((link) => link.href.substring(1));
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  return (
    <>
      <SkipToContent />
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "py-3 bg-dark-950/80 backdrop-blur-xl border-b border-white/[0.08] shadow-2xl shadow-black/50"
            : "py-6 bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center gap-3.5 group">
            <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-dark-900 border border-white/10 p-1.5 flex items-center justify-center group-hover:border-brand-purple/50 transition-colors shadow-lg">
              <Image
                src={getAssetPath('/logo.png')}
                alt="KIEY VERSE Logo"
                width={36}
                height={36}
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black text-lg tracking-wider text-white flex items-center gap-1.5 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-brand-purple transition-all">
                KIEY VERSE
              </span>
              <span className="text-[10px] tracking-widest uppercase text-dark-400 font-medium">
                Digital & Manpower
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 px-4 py-1.5 rounded-full bg-dark-900/60 border border-white/[0.08] backdrop-blur-md">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <Link
                  key={link.label}
                  href={resolveHref(link.href)}
                  className={cn(
                    "relative px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors rounded-full",
                    isActive
                      ? "text-white"
                      : "text-dark-300 hover:text-white hover:bg-white/[0.04]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-white/10 border border-white/15 rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Action & Status Indicator */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Status Pill */}
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-dark-900/80 border border-white/[0.08] text-[11px] text-dark-300">
              <span className="w-2 h-2 rounded-full bg-brand-lime animate-pulse" />
              <span>Building Growth</span>
            </div>

            {/* CTA */}
            <Link
              href={resolveHref('#contact')}
              className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-brand-purple to-brand-violet hover:from-purple-600 hover:to-indigo-600 shadow-lg shadow-brand-purple/20 transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-2 rounded-xl bg-dark-900 border border-white/10 text-white hover:bg-dark-850 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-dark-950/95 backdrop-blur-2xl lg:hidden flex flex-col justify-between pt-28 pb-10 px-6 overflow-y-auto"
          >
            <div className="flex flex-col gap-3">
              <div className="text-xs uppercase font-mono tracking-widest text-brand-purple mb-2">
                Navigation
              </div>
              {NAV_LINKS.map((link, idx) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                >
                  <Link
                    href={resolveHref(link.href)}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between py-3 border-b border-white/[0.06] text-xl font-display font-bold text-white hover:text-brand-purple transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-5 h-5 text-dark-400" />
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="pt-8 flex flex-col gap-4">
              <div className="p-4 rounded-2xl bg-dark-900 border border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-dark-300">
                  <span className="w-2 h-2 rounded-full bg-brand-lime animate-pulse" />
                  <span>HQ: {COMPANY_INFO.location}</span>
                </div>
                <span className="text-xs font-semibold text-brand-purple">Active</span>
              </div>

              <Link
                href={resolveHref('#contact')}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3.5 rounded-full text-center text-sm font-bold text-white bg-gradient-to-r from-brand-purple to-brand-violet shadow-lg shadow-brand-purple/20"
              >
                Start A Conversation
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
