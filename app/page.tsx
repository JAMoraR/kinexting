import type { Metadata } from 'next'
import HomePage from '@/components/home-page'
import DiscoveryOverview from '@/components/discovery-overview'
import StructuredData from '@/components/structured-data'
import { SITE_URL } from '@/lib/site'
import { homeFaqs } from '@/lib/seo'

export const metadata: Metadata = { alternates: { canonical: '/' } }

export default function Home() {
  return <>
    <StructuredData data={{
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'WebPage', '@id': `${SITE_URL}/#webpage`, url: SITE_URL, name: 'WhatsApp con IA, CRM y páginas web | Kinexting', description: 'Chatbots de WhatsApp con IA, desarrollo web y automatización para negocios de servicios. Conoce también el Plan gestor en preparación.', isPartOf: { '@id': `${SITE_URL}/#website` }, about: { '@id': `${SITE_URL}/#organization` }, inLanguage: 'es-MX' },
        { '@type': 'FAQPage', '@id': `${SITE_URL}/#faq`, isPartOf: { '@id': `${SITE_URL}/#webpage` }, mainEntity: homeFaqs.map(faq => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) },
      ],
    }} />
    <HomePage overview={<DiscoveryOverview />} />
  </>
}
