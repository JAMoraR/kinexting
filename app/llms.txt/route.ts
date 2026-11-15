import { SITE_URL, SITE_DESCRIPTION, CONTACT_EMAIL } from '@/lib/site'
import { services } from '@/lib/services'

export const dynamic = 'force-static'

/** Optional editorial index; it does not grant access or guarantee AI indexing. */
export function GET() {
  const text = `# Kinexting

> ${SITE_DESCRIPTION}

Sitio oficial en español: ${SITE_URL}/. Contacto comercial: ${CONTACT_EMAIL}.
Oferta vigente: únicamente Plan Asistente, con contratación trimestral o anual. Plan gestor: próximo lanzamiento, sin precio ni fecha anunciados. Los planes antiguos de web, omnicanal y servicios independientes no están disponibles.

## Plan disponible

${services.map(service => `- [${service.name}](${SITE_URL}/${service.slug}): ${service.description}`).join('\n')}

## Plan gestor: en preparación

- [Plan gestor y lista de espera](${SITE_URL}/waitlist): Nombre provisional de una plataforma prevista para reunir asistente de WhatsApp con IA y voz de marca, agenda automática, CRM de prospectos y ventas, página web y catálogo con chat, cobros y suscripciones, y validación de ideas según intereses del mercado. No se han anunciado precio ni fecha de lanzamiento. Registrarse es gratis y no obliga a contratar.

## Empresa

- [Inicio y planes](${SITE_URL}/): Plan Asistente disponible y próximo Plan gestor. Consultar precios vigentes en el sitio; no se publican importes fijos en este índice.
- [Sobre Kinexting](${SITE_URL}/sobre-nosotros): Plan Asistente, próximo Plan gestor, forma de trabajo y contacto.

## Optional

- [Privacidad](${SITE_URL}/legal/privacidad): Tratamiento de datos personales.
- [Términos de servicio](${SITE_URL}/legal/terminos-de-servicio): Condiciones de contratación.
- [Cancelación y facturación](${SITE_URL}/legal/cancelacion-y-facturacion): Condiciones de cancelación y cobro.
`
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } })
}
