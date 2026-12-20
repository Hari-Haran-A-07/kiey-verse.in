import Link from 'next/link';
import type { Metadata } from 'next';
import { Home, ArrowUpRight } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Page Not Found | KIEY VERSE',
  description: 'The page you are looking for does not exist.',
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-dark-950 flex flex-col">
      <Navbar />

      <main id="main-content" className="relative flex-1 flex items-center justify-center px-4 pt-28 pb-20">
        {/* Ambient background */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[400px] bg-brand-purple/10 blur-[140px] pointer-events-none rounded-full" />

        <div className="relative z-10 text-center max-w-lg">
          <h1 className="text-8xl sm:text-9xl font-black font-display text-transparent bg-clip-text bg-gradient-to-b from-white via-dark-300 to-dark-700 mb-4">
            404
          </h1>

          <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">
            Page Not Found
          </h2>

          <p className="text-dark-400 text-sm sm:text-base leading-relaxed mb-8">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
            Let&apos;s get you back on track.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="px-7 py-3 rounded-full text-sm font-bold text-white bg-gradient-to-r from-brand-purple to-brand-violet hover:shadow-xl hover:shadow-brand-purple/25 transition-all duration-300 flex items-center gap-2 hover:scale-[1.02]"
            >
              <Home className="w-4 h-4" />
              <span>Go Home</span>
            </Link>

            <Link
              href="/#contact"
              className="px-7 py-3 rounded-full text-sm font-bold text-white bg-dark-900/90 border border-white/15 hover:border-white/30 hover:bg-white/[0.06] transition-all duration-300 flex items-center gap-2"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
