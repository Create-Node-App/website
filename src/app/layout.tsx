import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import type React from 'react';
import '@/app/globals.css';
import { LayoutShell } from '@/components/layout-shell';
import { getTemplatesData } from '@/lib/data';
import { jsonLdScript, organizationJsonLd, websiteJsonLd } from '@/lib/seo';

const siteUrl = 'https://create-awesome-node-app.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Create Awesome Node App',
    template: '%s | Create Awesome Node App',
  },
  description:
    'One command. Any stack. Choose a template, add addons, and ship production-ready Node, Web, SaaS AI, and Vulpi Desktop apps.',
  keywords: [
    'node templates',
    'node.js starter',
    'create node app',
    'typescript boilerplate',
    'next.js template',
    'nestjs starter',
    'vulpi desktop',
    'node extensions',
  ],
  authors: [{ name: 'Create Awesome Node App Team', url: siteUrl }],
  creator: 'Create Awesome Node App',
  publisher: 'Create Awesome Node App',
  openGraph: {
    title: 'Create Awesome Node App',
    description:
      'One command. Any stack. Compose templates and addons into production-ready Node.js, Web, SaaS AI, and Desktop apps.',
    url: siteUrl,
    siteName: 'Create Awesome Node App',
    images: [
      {
        url: '/og-default.png',
        width: 1200,
        height: 630,
        alt: 'Create Awesome Node App – Templates & Extensions',
      },
      {
        url: '/og-default.svg',
        width: 1200,
        height: 630,
        alt: 'Create Awesome Node App – Templates & Extensions',
        type: 'image/svg+xml',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Create Awesome Node App',
    description: 'Discover Node.js templates and extensions to accelerate your development workflow.',
    images: ['/og-default.png', '/og-default.svg'],
    creator: '@',
  },
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  category: 'technology',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/site.webmanifest',
};

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' });
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-space-grotesk',
  weight: ['400', '500', '600', '700'],
});

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { templates, extensions, categories } = await getTemplatesData();

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans`}>
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: contenido controlado
          dangerouslySetInnerHTML={{
            __html: jsonLdScript({
              '@context': 'https://schema.org',
              '@graph': [organizationJsonLd(), websiteJsonLd()],
            }),
          }}
        />
        <LayoutShell
          catalogStats={{
            templates: templates.length,
            extensions: extensions.length,
            categories: categories.length,
          }}
          templatesIndex={templates.map((t) => ({ name: t.name, slug: t.slug }))}
          extensionsIndex={extensions.map((e) => ({ name: e.name, slug: e.slug }))}
        >
          {children}
        </LayoutShell>
      </body>
    </html>
  );
}
