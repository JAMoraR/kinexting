# Diagnóstico del renderizado de Google: 15 de noviembre de 2026

La prueba de URL publicada de Search Console mostró contenido legible y estado disponible para Google, con rastreo e indexación permitidos. Eso acredita elegibilidad técnica en esa prueba, no inclusión en el índice.

## Evidencia

- El HTML aportado contiene `BAILOUT_TO_CLIENT_SIDE_RENDERING` en una frontera de Suspense anterior a `<body>`, correspondiente a Analytics.
- El layout montaba `@vercel/analytics/next` directamente debajo de `<html>`, fuera de `<body>`; la versión instalada usa `useSearchParams` dentro de Suspense.
- El navegador de producción reprodujo React #419 al abrir `/sobre-nosotros`, y mostró un script de js.stripe.com en el DOM.
- La importación estándar de `@stripe/stripe-js` inyecta Stripe.js al evaluar el módulo. El checkout podía precargarse desde enlaces de la página informativa; además, inicializaba Stripe con la clave pública sin esperar una sesión de pago.
- El bloqueo de js.stripe.com lo establece robots.txt de Stripe. No se corrige modificando nuestro robots.txt ni alojando una copia del SDK.

## Correcciones locales

1. Analytics se monta dentro de `<body>` mediante un componente que espera a la hidratación. Se conserva la analítica de navegación sin generar su frontera incompleta durante el prerenderizado.
2. Se usa `@stripe/stripe-js/pure`, que no inyecta el script por el mero hecho de importar el módulo.
3. Stripe solo se inicializa cuando existe una sesión de pago y una clave compatible. Si falla la carga, el checkout muestra un error recuperable en lugar de dejar una promesa rechazada sin manejar. No se crean sesiones ni cobros durante esta prueba.
4. La comprobación del HTML generado rechaza ahora bailouts inesperados y scripts de pago en las páginas públicas informativas.

## Límites

El contenido principal ya se renderizaba en la captura de Google. No se ha demostrado que estos mensajes fueran la causa del estado “Rastreada: actualmente sin indexar”. Tras publicar, repetir la prueba de URL publicada para verificar recursos y consola; el estado del índice se comprueba por separado.

## Fuentes

- React #419: https://react.dev/errors/419
- Stripe, importación sin efectos secundarios: https://github.com/stripe/stripe-js#importing-loadstripe-without-side-effects


## Validación realizada

- TypeScript sin errores y build de producción completado.
- `scripts/check-seo-output.py` aprobado: las cuatro páginas públicas informativas no contienen `BAILOUT_TO_CLIENT_SIDE_RENDERING` ni scripts de js.stripe.com en su HTML inicial; se conservan metadatos, contenido y datos estructurados.
- Navegador: producción reprodujo React #419 y un script de Stripe en `/sobre-nosotros`.
- Navegador sobre build local: el mismo contenido es visible, consola sin errores/advertencias y cero scripts de Stripe. Al navegar al checkout, antes del pago, siguen siendo cero y la consola sigue limpia.
- No se crearon sesiones de pago ni se hicieron transacciones; el formulario bancario no se probó de extremo a extremo.
- Los ajustes requieren publicación y una nueva prueba de URL publicada en Search Console.
