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
        { '@type': 'WebPage', '@id': `${SITE_URL}/#webpage`, url: SITE_URL, name: 'Plan Asistente: WhatsApp con IA y CRM | Kinexting', description: 'Plan Asistente de Kinexting para WhatsApp con IA y CRM. Plan gestor en preparación: consulta las funciones previstas y la lista de espera.', isPartOf: { '@id': `${SITE_URL}/#website` }, about: { '@id': `${SITE_URL}/#organization` }, inLanguage: 'es-MX' },
        { '@type': 'FAQPage', '@id': `${SITE_URL}/#faq`, isPartOf: { '@id': `${SITE_URL}/#webpage` }, mainEntity: homeFaqs.map(faq => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) },
      ],
    }} />
    <HomePage overview={<DiscoveryOverview />} />
  </>
}
