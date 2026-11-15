import Link from 'next/link'
import { MASTER_PLANS } from '@/lib/plans'

/** Current public offer, rendered independently of the pricing API. */
export default function DiscoveryOverview() {
  return <section id="que-es-kinexting" aria-labelledby="kinexting-definition" className="container py-14 sm:py-20">
    <h2 id="kinexting-definition" className="text-3xl font-bold tracking-tight">¿Qué es Kinexting y qué ofrece?</h2>
    <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">Kinexting ofrece actualmente el Plan Asistente para atender por WhatsApp con inteligencia artificial y organizar la operación con un CRM. El Plan gestor está en preparación y tendrá su propia lista de espera. Son las dos opciones de la oferta actual: una disponible y otra próxima.</p>
    <div className="mt-8 grid gap-6 md:grid-cols-2">
      <article className="rounded-xl border bg-card p-6"><p className="text-sm font-semibold text-indigo-600 dark:text-cyan-400">DISPONIBLE</p><h3 className="mt-3 text-2xl font-semibold">Plan Asistente</h3><p className="mt-4 leading-relaxed text-muted-foreground">{MASTER_PLANS.asistente.description}</p><Link href="/chatbot-whatsapp-ia" className="mt-5 inline-block text-indigo-600 underline underline-offset-4 dark:text-cyan-400">Conocer el Plan Asistente</Link></article>
      <article className="rounded-xl border bg-card p-6"><p className="text-sm font-semibold text-indigo-600 dark:text-cyan-400">PRÓXIMAMENTE</p><h3 className="mt-3 text-2xl font-semibold">Plan gestor</h3><p className="mt-4 leading-relaxed text-muted-foreground">Estamos preparando un asistente con la voz de tu marca, agenda automática, CRM de prospectos, página web y catálogo con chat, cobros y suscripciones, y un validador de ideas. Su nombre es provisional; todavía no se anuncian precio ni fecha.</p><Link href="/waitlist" className="mt-5 inline-block text-indigo-600 underline underline-offset-4 dark:text-cyan-400">Unirme gratis a la lista de espera</Link></article>
    </div>
    <p className="mt-6 leading-relaxed text-muted-foreground">Conoce <Link href="/sobre-nosotros" className="underline underline-offset-4">quiénes somos</Link> o <Link href="/#pricing" className="underline underline-offset-4">consulta el precio del Plan Asistente</Link>. El Plan gestor aún no se puede contratar.</p>
  </section>
}
