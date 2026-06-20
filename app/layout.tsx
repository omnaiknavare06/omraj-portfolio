import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Omraj Naiknavare — AI & Data Science Student · Software Developer',
  description: 'Portfolio of Omraj Pravin Naiknavare — B.Tech AI & Data Science student at VIT Pune with experience in Android development, web engineering, and data analytics. Based in Pune, Maharashtra, India.',
  keywords: [
    'Omraj Naiknavare',
    'Omraj Pravin Naiknavare',
    'AI Data Science',
    'Android Developer',
    'Web Developer',
    'React',
    'Java',
    'Python',
    'VIT Pune',
    'Government Polytechnic Kolhapur',
    'Pune',
    'Maharashtra',
    'India',
  ],
  authors: [{ name: 'Omraj Pravin Naiknavare', url: 'mailto:omnaiknavare01@gmail.com' }],
  creator: 'Omraj Pravin Naiknavare',
  openGraph: {
    title: 'Omraj Naiknavare — AI & Data Science Student · Software Developer',
    description: 'Building real-world software — Android apps, web platforms, and AI-powered solutions. B.Tech AI & Data Science at VIT Pune.',
    url: 'https://omnaiknavare.dev',
    siteName: 'Omraj Naiknavare Portfolio',
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Omraj Naiknavare — Software Developer',
    description: 'AI & Data Science student · Android Developer · Web Developer · Pune, India.',
    creator: '@omnaiknavare',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export const viewport: Viewport = {
  themeColor: '#030712',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased noise">
        {children}
      </body>
    </html>
  );
}
