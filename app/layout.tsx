import SiteAnalytics from "@/components/site-analytics"
import type { Metadata, Viewport } from 'next'
import './globals.css'
import StructuredData from '@/components/structured-data'
import { SITE_URL, organizationSchema, websiteSchema } from '@/lib/site'
import { ThemeProvider } from '@/components/theme-provider'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Plan Asistente: WhatsApp con IA y CRM | Kinexting',
  keywords: 'Kinexting, digitalización, negocio, crecimiento',
  authors: [
    {
      name: 'Kinexting',
      url: 'https://www.kinexting.com',
    },
  ],
  creator: 'Kinexting',
  publisher: 'Kinexting',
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
  other: {
    'fb:app_id': '894860623358242',
  },
  // Open Graph
  openGraph: {
    title: 'Plan Asistente: WhatsApp con IA y CRM | Kinexting',
    description: 'Conoce el Plan Asistente de Kinexting para WhatsApp con IA y CRM, y la lista de espera del próximo Plan gestor.',
    url: 'https://www.kinexting.com',
    siteName: 'Kinexting',
    images: [
      {
        url: 'https://www.kinexting.com/og-social.png',
        width: 1200,
        height: 630,
        alt: 'Kinexting',
      },
      {
        url: 'https://www.kinexting.com/og-social.jpg',
        width: 1200,
        height: 630,
        alt: 'Kinexting',
      },
    ],
    locale: 'es_MX',
    type: 'website',
  },
  // Twitter Card
  twitter: {
    card: 'summary_large_image',
    title: 'Plan Asistente: WhatsApp con IA y CRM | Kinexting',
    description: 'Conoce el Plan Asistente de Kinexting para WhatsApp con IA y CRM, y la lista de espera del próximo Plan gestor.',
    images: [
      {
        url: 'https://www.kinexting.com/og-social.png',
        width: 1200,
        height: 630,
        alt: 'Kinexting',
      },
      {
        url: 'https://www.kinexting.com/og-social.jpg',
        width: 1200,
        height: 630,
        alt: 'Kinexting',
      },
    ],
  },
  icons: {
    icon: '/favicon.png',
  },
  description: 'Automatiza tu atención en WhatsApp con IA y CRM con el Plan Asistente. Conoce el próximo Plan gestor y únete a su lista de espera.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es-MX" suppressHydrationWarning className="scroll-smooth">
      <body className="overflow-x-hidden antialiased selection:bg-indigo-500/20 selection:text-indigo-600 dark:selection:bg-cyan-500/20 dark:selection:text-cyan-300">
        <StructuredData data={{ '@context': 'https://schema.org', '@graph': [organizationSchema, websiteSchema] }} />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          {children}
        </ThemeProvider>
        <SiteAnalytics />
      </body>
    </html>
  )
}
