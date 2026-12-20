import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Syne } from 'next/font/google';
import './globals.css';
import { organizationSchema, faqSchema, servicesCatalogSchema } from '@/data/schemaData';
import { getAssetPath } from '@/lib/utils';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#050505',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://kieyverse.in'),
  title: 'KIEY VERSE | Manpower & Digital Growth Partner',
  description: 'Top manpower agency and best digital growth partner in India. Empowering businesses with skilled manpower resourcing, IT & Non-IT staffing, digital marketing, SEO, performance ads, web development, and business consultation.',
  keywords: [
    'KIEY VERSE',
    'KIEYVERSE',
    'kieyverse.in',
    'manpower consultancy in Madurai',
    'recruitment agency Tamil Nadu',
    'digital marketing agency India',
    'lead generation services India',
    'hiring solutions for startups',
    'HR consultancy services',
    'digital marketing company India',
    'manpower resourcing India',
    'staffing agency India',
    'IT staffing India',
    'business consultation India',
    'SEO services India',
    'social media marketing',
    'web development India',
    'women-founded startup India'
  ],
  authors: [
    { name: 'Vijayalakshmi', url: 'https://kieyverse.in' },
    { name: 'Easwary', url: 'https://kieyverse.in' }
  ],
  creator: 'KIEY VERSE',
  publisher: 'KIEY VERSE',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://kieyverse.in',
  },
  openGraph: {
    title: 'KIEY VERSE | Manpower & Digital Growth Partner',
    description: 'Empowering businesses with skilled manpower resourcing, digital marketing, SEO, SMM, business consultation, and digital learning.',
    url: 'https://kieyverse.in',
    siteName: 'KIEY VERSE',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/logo.png',
        width: 500,
        height: 500,
        alt: 'KIEY VERSE - Manpower & Digital Growth Partner',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KIEY VERSE | Manpower & Digital Growth Partner',
    description: 'Connecting the right talent with high-impact opportunities while building scalable digital marketing engines across India.',
    images: ['/logo.png'],
  },
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="icon" href={getAssetPath('/logo.png')} />
        <link rel="apple-touch-icon" href={getAssetPath('/logo.png')} />
        <link rel="manifest" href={getAssetPath('/manifest.webmanifest')} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesCatalogSchema) }}
        />
      </head>
      <body className={`${jakarta.variable} ${syne.variable} font-sans bg-dark-950 text-foreground antialiased selection:bg-brand-purple selection:text-white`}>
        {children}
      </body>
    </html>
  );
}
