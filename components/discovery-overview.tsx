import Link from 'next/link'
import { MASTER_PLANS } from '@/lib/plans'
import { services } from '@/lib/services'

/** Public product context rendered on the server, independently of the price API. */
export default function DiscoveryOverview() {
  return <section id="que-es-kinexting" aria-labelledby="kinexting-definition" className="container py-14 sm:py-20">
    <h2 id="kinexting-definition" className="text-3xl font-bold tracking-tight">¿Qué es Kinexting y qué ofrece?</h2>
    <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">Kinexting ofrece chatbots de WhatsApp con inteligencia artificial, desarrollo web y automatización de procesos para negocios de servicios. Ayuda a organizar la atención y el seguimiento de clientes mediante soluciones cuyo alcance, integraciones y condiciones se definen antes de contratar.</p>
    <div className="mt-8 grid gap-5 md:grid-cols-3">{services.map(service => <article key={service.slug} className="rounded-xl border bg-card p-6"><h3 className="text-lg font-semibold"><Link href={`/${service.slug}`} className="text-indigo-600 underline underline-offset-4 dark:text-cyan-400">{service.name}</Link></h3><p className="mt-3 leading-relaxed text-muted-foreground">{service.description}</p></article>)}</div>
    <details className="mt-8 rounded-xl border p-5"><summary className="cursor-pointer text-lg font-semibold">¿Qué cubren los planes de Kinexting?</summary><dl className="mt-5 grid gap-5 sm:grid-cols-2">{Object.values(MASTER_PLANS).map(plan => <div key={plan.id}><dt className="font-semibold">{plan.title}</dt><dd className="mt-2 leading-relaxed text-muted-foreground">{plan.description}</dd></div>)}</dl><p className="mt-5 text-sm text-muted-foreground">Revisa los precios vigentes, los canales compatibles y las condiciones de cada plan antes de contratar. El Plan gestor se anuncia por separado y sigue en preparación.</p></details>
    <div className="mt-10 overflow-x-auto rounded-xl border">
      <table className="w-full min-w-[520px] text-left text-sm"><caption className="p-5 text-left text-lg font-semibold">Servicios por proyecto y futuro Plan gestor: ¿qué diferencia hay?</caption>
        <thead className="bg-muted/50"><tr><th scope="col" className="p-4">Opción</th><th scope="col" className="p-4">Qué puedes consultar</th><th scope="col" className="p-4">Estado</th></tr></thead>
        <tbody><tr className="border-t"><th scope="row" className="p-4 font-medium">Servicios de Kinexting</th><td className="p-4">Chatbots, sitios web y flujos de automatización con alcance e integraciones acordados para cada proyecto.</td><td className="p-4">Puedes solicitar información y una propuesta.</td></tr>
          <tr className="border-t"><th scope="row" className="p-4 font-medium"><Link href="/waitlist" className="underline underline-offset-4">Plan gestor</Link></th><td className="p-4">Una plataforma prevista para reunir WhatsApp con IA, agenda, CRM, página web, catálogo, cobros y validación de ideas.</td><td className="p-4">En preparación. Nombre provisional; precio y fecha pendientes.</td></tr></tbody>
      </table>
    </div>
    <p className="mt-6 leading-relaxed text-muted-foreground">Conoce <Link href="/sobre-nosotros" className="underline underline-offset-4">quiénes somos y cómo trabajamos</Link>, <Link href="/#pricing" className="underline underline-offset-4">consulta los planes</Link> o <Link href="/waitlist" className="underline underline-offset-4">únete gratis a la lista de espera del Plan gestor</Link>.</p>
  </section>
}
