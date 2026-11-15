import type { Metadata } from 'next'

export type ServiceMedia =
  | { kind: 'image'; src: string; alt: string; caption: string }
  | { kind: 'video'; src: string; poster: string; caption: string; tracks: { src: string; srcLang: string; label: string }[] }

export type Service = {
  slug: string
  name: string
  title: string
  description: string
  eyebrow: string
  headline: string
  intro: string
  visual: { label: string; steps: [string, string, string]; caption: string }
  media?: ServiceMedia
  benefits: { title: string; description: string }[]
  example: { title: string; description: string }
  scope: string
  process: string[]
  faqs: { question: string; answer: string }[]
}

// The single currently available public plan. Legacy service URLs redirect elsewhere.
export const services: Service[] = [
  {
    slug: 'chatbot-whatsapp-ia',
    name: 'Plan Asistente',
    title: 'Plan Asistente: WhatsApp con IA y CRM | Kinexting',
    description: 'Plan Asistente de Kinexting: atención en WhatsApp con inteligencia artificial, CRM, agenda, catálogo, colaboradores y metas en una sola plataforma.',
    eyebrow: 'Disponible actualmente',
    headline: 'Plan Asistente: WhatsApp con IA y CRM para tu negocio.',
    intro: 'El Plan Asistente es el único plan disponible actualmente en Kinexting. Automatiza la atención de WhatsApp con inteligencia artificial e incluye un CRM para organizar citas, catálogo, colaboradores, analíticas y metas. Puedes contratarlo por trimestre o por año. El Plan gestor se encuentra en preparación.',
    visual: { label: 'Plan Asistente en tu operación', steps: ['Una persona escribe por WhatsApp', 'El asistente orienta con información del negocio', 'Tu equipo da seguimiento desde el CRM'], caption: 'Flujo ilustrativo del Plan Asistente. La configuración y los requisitos de conexión se revisan durante la puesta en marcha.' },
    benefits: [
      { title: 'Atención en WhatsApp con IA', description: 'Configura respuestas basadas en tus servicios, horarios y condiciones, con criterios para que tu equipo intervenga cuando haga falta.' },
      { title: 'CRM y agenda incluidos', description: 'Organiza citas, catálogo, colaboradores y turnos, con sincronización de Google Calendar y seguimiento de conversaciones en WhatsApp.' },
      { title: 'Analíticas y metas', description: 'Consulta el rendimiento de tu operación y establece metas semanales, mensuales, anuales o de plazo abierto desde el CRM.' },
    ],
    example: { title: 'De una conversación a su seguimiento', description: 'Una persona pregunta por un servicio en WhatsApp. El asistente usa la información configurada para orientarla y el CRM permite organizar el seguimiento y las citas. Este es un ejemplo ilustrativo, no un resultado medido de un cliente.' },
    scope: 'El Plan Asistente incluye la atención en WhatsApp y el CRM descritos en su ficha. Antes de conectar el número se revisan su compatibilidad y los requisitos de configuración. Los canales de redes sociales, las páginas web y otros planes antiguos no se ofrecen como planes independientes. La IA puede equivocarse y requiere información actualizada y supervisión.',
    process: ['Elige la contratación trimestral o anual del Plan Asistente.', 'Prepara la información de tu negocio y revisa los requisitos de conexión.', 'Configura la atención y el CRM, prueba las respuestas y define cuándo interviene tu equipo.'],
    faqs: [
      { question: '¿Qué plan puedo contratar ahora en Kinexting?', answer: 'Actualmente solo se puede contratar el Plan Asistente. El Plan gestor está en preparación, tiene nombre provisional y todavía no se han anunciado su precio ni su fecha de lanzamiento.' },
      { question: '¿El Plan Asistente incluye CRM y agenda?', answer: 'Sí. Incluye un CRM para citas, catálogo, colaboradores, analíticas y metas, con sincronización de Google Calendar. Consulta las funciones y condiciones vigentes antes de contratar.' },
      { question: '¿Puedo contratar una página web o un plan omnicanal por separado?', answer: 'No forman parte de la oferta actual. La página web con catálogo y chat conectado es una función prevista para el futuro Plan gestor, que aún no se puede contratar.' },
      { question: '¿Tengo que cambiar mi número de WhatsApp?', answer: 'Se revisa primero la configuración y compatibilidad del número con la conexión prevista. Los requisitos y el posible impacto en la operación se explican antes de realizar cambios.' },
    ],
  },
]

export function serviceMetadata(service: Service): Metadata {
  return {
    title: service.title, description: service.description,
    alternates: { canonical: `/${service.slug}` },
    openGraph: { title: service.title, description: service.description, url: `/${service.slug}`, siteName: 'Kinexting', locale: 'es_MX', type: 'website', images: [{ url: '/og-social.png', width: 1200, height: 630, alt: service.name + ' | Kinexting' }] },
    twitter: { card: 'summary_large_image', title: service.title, description: service.description, images: ['/og-social.png'] },
  }
}
