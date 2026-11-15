/** Canonical host verified against the public redirect on 2026-11-15. */
export const SITE_URL = 'https://www.kinexting.com'
export const SITE_NAME = 'Kinexting'
export const SITE_DESCRIPTION = 'Kinexting ofrece chatbots de WhatsApp con IA, desarrollo web y automatización de procesos para negocios de servicios. El Plan gestor está en preparación.'
export const CONTACT_EMAIL = 'contacto@kinexting.com'

export const organizationSchema = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/logos/fullBlack.png`,
  description: SITE_DESCRIPTION,
  email: CONTACT_EMAIL,
  contactPoint: [{ '@type': 'ContactPoint', contactType: 'Información comercial', email: CONTACT_EMAIL, availableLanguage: 'es' }],
}

export const websiteSchema = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  inLanguage: 'es-MX',
  publisher: { '@id': `${SITE_URL}/#organization` },
}
