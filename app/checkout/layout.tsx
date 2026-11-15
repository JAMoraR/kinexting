import type { Metadata } from 'next'

export const metadata: Metadata = {
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
  title: 'Checkout | Kinexting',
  description:
    'Contrata el Plan Asistente de Kinexting para WhatsApp con IA y CRM. El Plan gestor todavía no está disponible para contratar.',
  alternates: {
    canonical: '/checkout',
  },
  openGraph: {
    title: 'Checkout | Kinexting',
    description:
      'Contrata el Plan Asistente de Kinexting para WhatsApp con IA y CRM. El Plan gestor todavía no está disponible para contratar.',
    url: 'https://www.kinexting.com/checkout',
    siteName: 'Kinexting',
    locale: 'es_MX',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Checkout | Kinexting',
    description:
      'Contrata el Plan Asistente de Kinexting para WhatsApp con IA y CRM. El Plan gestor todavía no está disponible para contratar.',
  },
}

export default function CheckoutLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return children
}
