import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page Not Found | KIEY VERSE',
  description: 'The page you are looking for does not exist.',
};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-dark-950 flex items-center justify-center px-4">
      {/* Ambient background */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[400px] bg-brand-purple/8 blur-[140px] pointer-events-none rounded-full" />

      <div className="relative z-10 text-center max-w-lg">
        {/* 404 Heading */}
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

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="px-7 py-3 rounded-full text-sm font-bold text-white bg-gradient-to-r from-brand-purple to-brand-violet hover:shadow-xl hover:shadow-brand-purple/25 transition-all duration-300 flex items-center gap-2 hover:scale-[1.02]"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
              />
            </svg>
            <span>Go Home</span>
          </Link>

          <Link
            href="/#contact"
            className="px-7 py-3 rounded-full text-sm font-bold text-white bg-dark-900/90 border border-white/15 hover:border-white/30 hover:bg-white/[0.06] transition-all duration-300 flex items-center gap-2"
          >
            <span>Contact Us</span>
          </Link>
        </div>

        {/* Footer note */}
        <p className="mt-12 text-xs text-dark-500 font-mono">
          KIEY VERSE — Manpower & Digital Growth Partner
        </p>
      </div>
    </main>
  );
}
