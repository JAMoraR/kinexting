# Auditoría GEO y SEO: Kinexting

> Corrección posterior de oferta: actualmente solo se comercializa el Plan Asistente; el Plan gestor está en preparación. Las observaciones de esta auditoría sobre tres servicios/cuatro planes describen el estado anterior, no la oferta vigente. El catálogo público, contenido, schema, sitemap y llms.txt se ajustaron a esta aclaración.

Fecha: 15 de noviembre de 2026, America/Cancun. Dominio canónico comprobado: https://www.kinexting.com/. Negocio: servicios digitales y software para negocios de servicios; Plan gestor en preparación. Aplicada la skill `geo`, con tres subagentes cubriendo sus cinco áreas: técnico; contenido y schema; visibilidad y plataformas.

## Diagnóstico

No se encontró un bloqueo general en robots.txt ni una web vacía de contenido en servidor. Inicio, waitlist y empresa responden 200 con HTML prerenderizado; el dominio sin www redirige al dominio con www. El problema de descubribilidad es real en la muestra de búsquedas realizada, pero los datos disponibles no permiten atribuirlo a una única causa ni confirmar la cobertura actual de Google/Bing.

La línea base aportada por el propietario registró 25 impresiones web, 1 clic y una impresión en funciones de IA durante los periodos exportados, previos a estos cambios. Las búsquedas de marca y `site:kinexting.com` en el motor disponible durante esta auditoría no recuperaron páginas propias. Esto no equivale a una prueba de desindexación: Search Console ya muestra apariciones históricas.

## Evaluación editorial previa a los cambios

Las puntuaciones siguientes son una rúbrica heurística para priorizar trabajo, **no métricas de Google, resultados de herramientas de posicionamiento, probabilidades de cita ni mediciones de rendimiento**. La autoridad externa y la preparación de plataformas tienen confianza baja porque la muestra de búsqueda es limitada. No se asigna un resultado posterior de ranking sin datos nuevos.

| Área | Puntuación observada | Peso | Aporte |
| --- | ---: | ---: | ---: |
| Citabilidad | 62/100 | 25 % | 15,5 |
| Autoridad de marca | 15/100 | 20 % | 3,0 |
| Contenido y E-E-A-T | 42/100 | 20 % | 8,4 |
| Base técnica | 68/100 | 15 % | 10,2 |
| Datos estructurados | 65/100 | 10 % | 6,5 |
| Preparación para plataformas | 45/100 | 10 % | 4,5 |
| **Índice editorial compuesto** | **48,1/100** | **100 %** | **48,1** |

Citabilidad: respuestas útiles en servicios y waitlist, pero las FAQ del inicio no estaban en HTML inicial. Contenido: procesos descritos, contacto y legales presentes, con cifras y garantías sin evidencia. Técnica: SSR/HTTPS/robots correctos, pero contenido visualmente oculto y rutas impropias indexables. Schema: cobertura buena en servicios, incompleta en empresa/waitlist. Marca: no se corroboraron perfiles externos ni referencias independientes en la muestra. No se penaliza la ausencia de Wikipedia, Article o reseñas cuando no corresponde tenerlos.

## Evidencia y correcciones

| Prioridad | Evidencia antes de modificar | Acción local |
| --- | --- | --- |
| Alta | FAQ de inicio: preguntas presentes, respuestas ausentes fuera de scripts | Acordeón nativo details/summary. Respuestas completas en HTML y utilizables sin JS; contenido y FAQPage comparten los mismos datos. |
| Alta | H1 del inicio con `opacity:0`; muchos bloques dependían de hidratación para verse | Contenido visible antes de ejecutar JavaScript. Se conserva movimiento progresivo. |
| Alta | Catálogo inicial con skeletons; precios llegan desde `/api/prices` | Resumen público en servidor de servicios y de los cuatro planes, sin inventar importes. Los precios dinámicos siguen funcionando. |
| Alta | `/checkout`: 200, index/follow, unas 8 palabras y ningún H1 en HTML inicial | Noindex genérico y Googlebot; retirada del sitemap; herencia para `/checkout/return`. |
| Alta | `/admin/login`: 200 index/follow, canonical heredado a inicio | Layout administrativo noindex; retirada de canonical global para que rutas sin canonical propio no se atribuyan al inicio. No modifica la autenticación. |
| Alta | Cifras sin fuente: 68 %, <2s, ~20h, 87 %, 40 %; garantías de información exacta e historial conservado | Retiradas las afirmaciones no demostradas; los paneles se identifican como ejemplos ilustrativos. FAQ condiciona conexiones y conservación de historial a evaluación previa. |
| Media | Definición de empresa dispersa; contacto y datos estructurados irregulares | Bloque factual “Qué es Kinexting”, tabla de servicios actuales vs Plan gestor futuro, enlaces a servicios/empresa/waitlist. Entidad centralizada en `lib/site.ts`. |
| Media | Facebook/X/Instagram/LinkedIn apuntaban a `#`; CTA con número de WhatsApp de ejemplo | Retirados enlaces sociales sin destino y sustituido ese CTA por el correo comercial ya publicado. No se inventan perfiles `sameAs`. |
| Media | Empresa sin AboutPage; waitlist con grafo escaso | Organization/WebSite globales; AboutPage, WebPage, Service futuro, FAQPage y breadcrumbs según la página. Los servicios conservan Service y FAQPage. No se añaden precios/reseñas ni disponibilidad falsa. |
| Complementaria | No había índice editorial para consumidores de llms.txt | Ruta estática `/llms.txt`, generada con servicios, URL canónica y estado futuro del Plan gestor. Es opcional, no un requisito de indexación. |

### Reglas de rastreo

El robots.txt público observado respondía 200 y permitía `/`, excluyendo solo `/api/`. Se conserva esa política. No fue necesario abrir APIs ni cambiar preferencias de entrenamiento. Los metadatos noindex de administración/checkout deben poder ser leídos por los rastreadores: no se esconden detrás de un Disallow nuevo. Noindex no sustituye la autenticación.

No se comprobó acceso desde IP auténtica de OAI-SearchBot, PerplexityBot o Claude-SearchBot. Una petición con su nombre como User-Agent desde otra IP no demostraría acceso real. La consulta de solo lectura al conector de Vercel confirmó que el proyecto `kinexting` no tiene configuración de firewall personalizada (`configured: false`); aplica el firewall predeterminado. Vercel también confirmó que el dominio raíz redirige a www con 308. Esto no descarta reglas administradas de plataforma ni problemas desde un origen específico. No se modificó el WAF.

La herramienta de apertura web de esta sesión falló al recuperar inicio/waitlist mientras que la descarga HTTP directa devolvió 200. Se registra como discrepancia no resuelta: no permite afirmar que todas las IA estén bloqueadas, ni que todas puedan acceder. Para atribuirla harían falta registros de peticiones reales o un diagnóstico de la plataforma.

### SEO frente a entrenamiento y archivos de IA

La skill contiene afirmaciones generalizadas que se contrastaron con documentación oficial. OAI-SearchBot es búsqueda y GPTBot es entrenamiento; sus preferencias son independientes. Claude-SearchBot/Claude-User se distinguen de ClaudeBot. PerplexityBot permite descubrimiento para búsqueda y no es un rastreador de entrenamiento. Google no exige llms.txt ni un tipo especial de schema para sus resultados de IA. Se priorizaron HTML, enlaces, información verificable y elegibilidad de indexación.

Las FAQ comerciales pueden describirse en schema.org sin que eso implique derecho a resultados enriquecidos de FAQ en Google. El marcado solo representa preguntas realmente presentes y accesibles en cada página.

## Qué sigue sin resolverse con código

1. **Indexación y canonical seleccionado:** inspeccionar `/`, `/waitlist`, `/sobre-nosotros` y las tres páginas de servicio en Google Search Console. Verificar el dominio en Bing Webmaster Tools y enviar el sitemap canónico. No se dispone aquí de acceso a esas propiedades.
2. **Rastreo real:** revisar registros de Vercel/WAF y verificar IPs oficiales antes de habilitar excepciones. Distinguir denegaciones de ausencia de visitas del bot.
3. **Autoridad y experiencia:** publicar demostraciones reales, metodología del validador cuando exista, requisitos de integración y casos documentados. Faltan evidencias suficientes para afirmar experiencia o resultados concretos.
4. **Perfiles oficiales:** aportar URLs reales de empresa para enlazarlas desde la web y, una vez corroboradas, en sameAs. No se crearon cuentas ni se publicaron mensajes externos.
5. **Rendimiento de campo:** Core Web Vitals y cobertura del índice no fueron medidos. No se afirma haber aprobado Lighthouse/CrUX ni que el CDN garantice buen rendimiento móvil.

## Plan de seguimiento de 30 días

- Días 1–7, después de publicar: validar respuestas HTTP, robots, noindex y canonical en producción; enviar sitemap; inspeccionar URLs comerciales. Registrar fecha del despliegue y de rastreo, que pueden diferir.
- Días 8–14: revisar URLs descubiertas/rastreadas e impresiones por consulta; preparar una demostración verificable del servicio principal y completar información empresarial confirmada.
- Días 15–21: revisar registros de rastreadores y conexiones; publicar contenido original solo si hay material sustantivo, no páginas duplicadas para cada palabra clave.
- Días 22–30: comparar ventanas equivalentes de búsqueda y conversiones confirmadas; repetir un conjunto fijo de consultas en asistentes con búsqueda habilitada. Registrar plataforma, fecha, consulta, país, mención y URL citada. No mezclar modelos sin navegación con búsqueda en tiempo real.

Consultas de seguimiento: “qué es Kinexting”, “Kinexting chatbot WhatsApp”, “chatbot de WhatsApp con IA para negocios de servicios”, “automatización de citas por WhatsApp”, “desarrollo web para negocios”, “Plan gestor Kinexting”. Priorizar nuevas impresiones relevantes; los porcentajes sobre una base de una impresión reciente son inestables.

## Muestra y límites

Se descargaron robots.txt y el sitemap, inicio en ambas variantes para comprobar redirección, waitlist, empresa, checkout y login administrativo. Se revisaron además las tres páginas de servicios en el código. No se rastreó más de 50 páginas. Las descargas públicas se limitaron a 30 segundos por petición y se espaciaron; no se accedió a paneles privados ni a datos de clientes.

| URL pública inspeccionada | Resultado observado antes de los cambios locales |
| --- | --- |
| https://kinexting.com/ | Redirige al dominio www; respuesta final 200 |
| https://www.kinexting.com/ | 200, HTML prerenderizado, index/follow, canonical propio |
| https://www.kinexting.com/waitlist | 200, texto y preguntas visibles, index/follow, canonical propio |
| https://www.kinexting.com/sobre-nosotros | 200, contenido presente; claims sin evidencia y sin AboutPage |
| https://www.kinexting.com/checkout | 200, index/follow, HTML comercial casi vacío |
| https://www.kinexting.com/admin/login | 200, index/follow, canonical a inicio |
| https://www.kinexting.com/robots.txt | 200, permite páginas públicas |
| https://www.kinexting.com/sitemap.xml | 200, dominio www; incluía checkout |

## Validación reproducible

- `pnpm exec tsc --noEmit`: comprobación de tipos independiente; Next tiene desactivada la validación de tipos en build.
- `pnpm build`: compilación y generación de producción.
- `python3 scripts/check-seo-output.py`: sobre los archivos generados; comprueba canonical, H1 visible, entidad sin duplicados, respuestas FAQ fuera de scripts coincidentes con JSON-LD, resumen de planes, enlaces de descubrimiento, noindex de checkout/administración, sitemap, robots y llms.txt.
- `git diff --check`: integridad de los cambios.

Resultados: TypeScript sin errores; build de producción completado con 47 páginas generadas; comprobación SEO de seis páginas públicas, tres rutas noindex, sitemap, robots y llms.txt aprobada; diff sin errores de espacios. No se ejecutaron pruebas visuales de navegador ni mediciones de campo.

El propietario confirmó posteriormente el despliegue a producción. Una nueva descarga de la home pública verificó la definición “¿Qué es Kinexting y qué ofrece?”, las nuevas preguntas y los tipos Organization, WebSite, WebPage y FAQPage. Esta comprobación acredita publicación del inicio, no cobertura de los índices ni mejoras de ranking.

## Fuentes oficiales consultadas

- Google AI features: https://developers.google.com/search/docs/appearance/ai-features
- OpenAI crawlers: https://developers.openai.com/api/docs/bots
- Perplexity crawlers: https://docs.perplexity.ai/docs/resources/perplexity-crawlers
- Anthropic crawlers: https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler


## Seguimiento tras publicar: descubrimiento de marca

El propietario probó ChatGPT sin sesión: al proporcionar la URL obtuvo una descripción correcta y tarjetas de productos; al preguntar solo por “Kinexting”, obtuvo propuestas de nombres parecidos o términos ajenos. Es una observación de dos tipos de consulta, no un estudio de visibilidad ni una prueba de que las tarjetas provengan de resultados enriquecidos del buscador.

La nueva búsqueda de marca exacta, marca con WhatsApp y `site:www.kinexting.com` en el motor disponible no recuperó páginas propias; aparecieron coincidencias ajenas en un tesauro. No se atribuye a estas coincidencias la causa de las respuestas de ChatGPT. La evidencia sigue separando acceso/comprensión al proporcionar la URL de descubrimiento por nombre.

Siguiente diagnóstico: inspeccionar el inicio y `/sobre-nosotros` en Google Search Console y Bing Webmaster Tools; comprobar indexación, último rastreo y canonical seleccionado, y enviar sitemap/solicitar rastreo cuando corresponda. No está confirmado si ambas propiedades están verificadas. Después, corroborar perfiles oficiales y referencias externas de marca. No cambiar el nombre ni introducir términos ajenos en la web basándose solo en estas respuestas.
