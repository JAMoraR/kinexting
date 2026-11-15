import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Calendar,
  CheckCircle2,
  Clock,
  Cpu,
  Layers,
  Menu,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import StructuredData from "@/components/structured-data"
import { SITE_URL } from "@/lib/site"
import ThemeToggle from "@/components/theme-toggle"

const title = "Sobre Kinexting | WhatsApp con IA, automatización y desarrollo web"
const description = "Kinexting desarrolla asistentes de WhatsApp con IA, automatizaciones y sitios web para negocios de servicios. Conoce cómo trabajamos y el próximo Plan gestor."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/sobre-nosotros" },
  openGraph: {
    title, description, url: "/sobre-nosotros", siteName: "Kinexting", locale: "es_MX", type: "website",
    images: [{ url: "/og-social.png", width: 1200, height: 630, alt: "Sobre Kinexting" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-social.png"] },
}

const pillars = [
  {
    title: "Atención Conversacional con IA",
    subtitle: "WhatsApp y Redes Sociales",
    description:
      "Diseñamos asistentes para responder preguntas frecuentes con información aprobada por tu negocio y reunir datos de prospectos. Los canales, la conexión con agenda y la atención humana se acuerdan según el proyecto.",
    icon: Bot,
    badge: "Canales con IA",
    gradient: "from-blue-500/10 via-indigo-500/10 to-transparent",
    border: "border-indigo-500/20",
  },
  {
    title: "Sistema CRM Todo-en-Uno",
    subtitle: "Gestión Operativa Centralizada",
    description:
      "Revisamos cómo organizar contactos, solicitudes y seguimiento comercial. El CRM, la agenda y las conexiones necesarias se definen en el plan o propuesta que contrates.",
    icon: Layers,
    badge: "Plataforma Integral",
    gradient: "from-cyan-500/10 via-teal-500/10 to-transparent",
    border: "border-cyan-500/20",
  },
  {
    title: "Implementación & Soporte Humano",
    subtitle: "Acompañamiento Continuo",
    description:
      "Definimos contigo los flujos de conversación, la información de servicios y los criterios de revisión. Acordamos las pruebas, la puesta en marcha, el soporte y las responsabilidades de mantenimiento.",
    icon: Zap,
    badge: "Servicio B2B",
    gradient: "from-purple-500/10 via-pink-500/10 to-transparent",
    border: "border-purple-500/20",
  },
  {
    title: "Transparencia & Seguridad",
    subtitle: "Infraestructura Confiable",
    description:
      "Documentamos alcances, costos, condiciones de contratación y tratamiento de datos. Puedes consultar las políticas de privacidad, términos de servicio y cancelación antes de contratar.",
    icon: ShieldCheck,
    badge: "Confianza Jurídica",
    gradient: "from-emerald-500/10 via-green-500/10 to-transparent",
    border: "border-emerald-500/20",
  },
]

const highlights = [
  {
    value: "WhatsApp",
    label: "Atención con IA",
    subtext: "Respuestas basadas en información y reglas acordadas con tu negocio",
    icon: Clock,
  },
  {
    value: "Web",
    label: "Presencia digital",
    subtext: "Sitios adaptables para explicar tus servicios y facilitar el contacto",
    icon: Sparkles,
  },
  {
    value: "Flujos",
    label: "Procesos conectados",
    subtext: "Automatizaciones con herramientas, permisos y límites definidos",
    icon: Target,
  },
  {
    value: "3 y 12",
    label: "Meses de contratación",
    subtext: "Periodos trimestrales y anuales; consulta el alcance de cada plan",
    icon: Calendar,
  },
]

const values = [
  {
    title: "Claridad sin rodeos",
    description:
      "Explicamos la tecnología sin tecnicismos innecesarios. Precios transparentes, alcances definidos y comunicación directa.",
    icon: CheckCircle2,
  },
  {
    title: "Precisión tecnológica",
    description:
      "Probamos preguntas habituales, información incompleta y casos que requieren atención humana. La IA puede equivocarse; delimitamos sus respuestas y los criterios de revisión.",
    icon: Cpu,
  },
  {
    title: "Orientación a resultados",
    description:
      "Partimos de una tarea concreta y un resultado que puedas revisar: recibir solicitudes, organizar información o facilitar el seguimiento. Las mejoras se evalúan con datos de tu operación.",
    icon: TrendingUp,
  },
  {
    title: "Acompañamiento genuino",
    description:
      "Revisamos contigo qué necesita cambiar cuando crecen tus servicios o tus herramientas. Los ajustes y el mantenimiento se acuerdan según el alcance contratado.",
    icon: Users,
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <StructuredData data={{ "@context": "https://schema.org", "@type": "AboutPage", "@id": `${SITE_URL}/sobre-nosotros#webpage`, url: `${SITE_URL}/sobre-nosotros`, name: "Sobre Kinexting: servicios y forma de trabajo", description: "Información sobre Kinexting, sus servicios de chatbot, desarrollo web y automatización, y el Plan gestor en preparación.", inLanguage: "es-MX", isPartOf: { "@id": `${SITE_URL}/#website` }, about: { "@id": `${SITE_URL}/#organization` } }} />
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-md">
        <div className="container flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2 group">
              <Image
                src="/logos/fullBlack.png"
                alt="Kinexting"
                width={120}
                height={30}
                className="h-7 w-auto block dark:hidden transition-opacity group-hover:opacity-85"
                priority
              />
              <Image
                src="/logos/fullWhite.png"
                alt="Kinexting"
                width={120}
                height={30}
                className="h-7 w-auto hidden dark:block transition-opacity group-hover:opacity-85"
                priority
              />
            </Link>

            <nav className="hidden md:flex items-center gap-5 text-sm font-medium">
              <Link href="/#services" className="text-muted-foreground hover:text-foreground transition-colors">
                Beneficios
              </Link>
              <Link href="/#crm" className="text-muted-foreground hover:text-foreground transition-colors">
                CRM Todo-en-Uno
              </Link>
              <Link href="/#pricing" className="text-muted-foreground hover:text-foreground transition-colors">
                Planes
              </Link>
              <Link href="/#faq" className="text-muted-foreground hover:text-foreground transition-colors">
                FAQ
              </Link>
              <span className="text-primary font-semibold">Sobre nosotros</span>
            </nav>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <Link href="/" className="hidden sm:inline-flex">
              <Button variant="ghost" size="sm" className="gap-1.5 text-xs">
                <ArrowLeft className="h-3.5 w-3.5" />
                Inicio
              </Button>
            </Link>
            <Link href="/checkout">
              <Button size="sm" className="h-9 bg-indigo-600 hover:bg-indigo-700 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 font-semibold text-xs">
                Comenzar
              </Button>
            </Link>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="h-10 w-10 md:hidden" aria-label="Abrir menú de navegación">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[min(85vw,320px)] flex flex-col justify-between">
                <div>
                  <SheetHeader className="text-left pb-4 border-b border-border/70">
                    <SheetTitle className="text-base font-bold">Navegación</SheetTitle>
                  </SheetHeader>
                  <nav className="mt-4 flex flex-col gap-1">
                    <Link href="/" className="flex min-h-[44px] items-center rounded-xl px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted/70">
                      Inicio
                    </Link>
                    <Link href="/#services" className="flex min-h-[44px] items-center rounded-xl px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted/70">
                      Beneficios
                    </Link>
                    <Link href="/#crm" className="flex min-h-[44px] items-center rounded-xl px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted/70">
                      CRM Todo-en-Uno
                    </Link>
                    <Link href="/#pricing" className="flex min-h-[44px] items-center rounded-xl px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted/70">
                      Planes
                    </Link>
                    <Link href="/#faq" className="flex min-h-[44px] items-center rounded-xl px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted/70">
                      FAQ
                    </Link>
                    <span className="flex min-h-[44px] items-center rounded-xl bg-primary/10 px-3 py-2.5 text-sm font-semibold text-primary">
                      Sobre nosotros
                    </span>
                  </nav>
                </div>
                <div className="border-t border-border/70 pt-4">
                  <Link href="/checkout" className="block">
                    <Button className="w-full h-11 bg-indigo-600 hover:bg-indigo-700 dark:bg-cyan-500 dark:text-slate-950 font-semibold">
                      Comenzar ahora
                    </Button>
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/60 bg-gradient-to-b from-primary/[0.05] via-background to-background py-12 sm:py-16 md:py-24">
        <div className="container relative z-10">
          <div className="max-w-4xl space-y-5 sm:space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-primary/10 text-primary hover:bg-primary/15 border-none font-semibold">
                Nuestra Empresa
              </Badge>
              <span className="text-xs text-muted-foreground">· Tecnología B2B para Servicios y Clínicas</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl text-foreground">
              Qué es Kinexting y cómo ayudamos a tu negocio
            </h1>

            <p className="max-w-3xl text-base leading-relaxed text-muted-foreground md:text-xl">
              Kinexting desarrolla asistentes de WhatsApp con inteligencia artificial, automatizaciones de procesos y sitios web para negocios de servicios. Diseñamos cada solución a partir de tus servicios, la información que necesitan tus clientes y las herramientas que ya utilizas.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
              <Link href="/#pricing" className="w-full sm:w-auto">
                <Button className="w-full sm:w-auto h-11 bg-indigo-600 hover:bg-indigo-700 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 font-semibold gap-2">
                  Ver nuestros planes
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/checkout" className="w-full sm:w-auto">
                <Button variant="outline" className="w-full sm:w-auto h-11 font-medium">
                  Solicitar contratación
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Subtle Decorative Background Element */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-cyan-500/5 blur-3xl" />
      </section>

      <section aria-labelledby="oferta-kinexting" className="container py-12 sm:py-16">
        <h2 id="oferta-kinexting" className="text-2xl font-bold tracking-tight sm:text-3xl">Servicios actuales y próximo Plan gestor</h2>
        <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">Puedes consultar nuestros servicios de <Link href="/chatbot-whatsapp-ia" className="underline underline-offset-4">chatbot de WhatsApp con IA</Link>, <Link href="/desarrollo-web" className="underline underline-offset-4">desarrollo web</Link> y <Link href="/automatizacion-negocios" className="underline underline-offset-4">automatización de procesos</Link>. El alcance, las integraciones y los costos se confirman en el plan o la propuesta correspondiente.</p>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">El Plan gestor es una plataforma en preparación que reunirá asistente de WhatsApp, agenda, CRM, página web con catálogo, cobros y validación de ideas. Su nombre es provisional y su precio y fecha de lanzamiento aún no están anunciados.</p>
        <Link href="/waitlist" className="mt-5 inline-flex min-h-11 items-center gap-2 text-indigo-600 underline underline-offset-4 dark:text-cyan-400">Conocer el Plan gestor y su lista de espera <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
      </section>

      {/* Metrics / Key Highlights */}
      <section className="border-b border-border/60 bg-card/40 py-10 md:py-14">
        <div className="container">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((stat) => {
              const Icon = stat.icon
              return (
                <Card key={stat.label} className="border-border/70 bg-card/80 backdrop-blur shadow-sm">
                  <CardContent className="space-y-3 p-6">
                    <div className="flex items-center justify-between">
                      <span className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
                        {stat.value}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{stat.label}</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{stat.subtext}</p>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Story & Narrative Section */}
      <section className="container py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="space-y-6">
            <Badge className="bg-primary/10 text-primary hover:bg-primary/15 border-none font-semibold">
              El problema que resolvemos
            </Badge>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl text-foreground">
              De una necesidad concreta a un proyecto con alcance definido
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                Una pregunta de precios que llega fuera de horario, una solicitud copiada entre herramientas o un sitio que no explica tus servicios son puntos concretos que podemos revisar contigo. Empezamos por entender el proceso y la información disponible.
              </p>
              <p>
                Antes de configurar una solución acordamos qué debe hacer, qué datos necesita y cuándo debe intervenir una persona. Las conexiones dependen de las herramientas, sus permisos y los límites de cada servicio.
              </p>
              <p className="font-medium text-foreground">
                Nuestra forma de trabajar combina contenido aprobado por tu negocio, reglas explícitas y pruebas de los casos habituales. Distinguimos el alcance que puedes contratar hoy de las funciones del Plan gestor, que siguen en preparación.
              </p>
            </div>
          </div>

          {/* Interactive Feature Snapshot Card */}
          <div className="relative">
            <div className="rounded-2xl border border-border/80 bg-gradient-to-br from-card via-card/90 to-background p-6 shadow-xl space-y-6">
              <div className="flex items-center justify-between border-b border-border/60 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-foreground">Ecosistema Kinexting</h4>
                    <p className="text-xs text-muted-foreground">Ejemplo de flujo sujeto al alcance del proyecto</p>
                  </div>
                </div>
                <Badge variant="outline" className="border-emerald-500/40 text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 text-xs">
                  Ejemplo ilustrativo
                </Badge>
              </div>

              <div className="space-y-3 text-xs md:text-sm">
                <div className="flex items-start gap-3 rounded-lg border border-border/50 bg-background/60 p-3.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-500 font-bold text-xs">1</span>
                  <div>
                    <strong className="text-foreground">Solicitud de información:</strong>
                    <p className="text-muted-foreground">Una persona pregunta por WhatsApp. El asistente usa la información de servicios aprobada para orientarla y solicitar los datos necesarios para continuar.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-lg border border-border/50 bg-background/60 p-3.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-500 font-bold text-xs">2</span>
                  <div>
                    <strong className="text-foreground">Seguimiento y agenda:</strong>
                    <p className="text-muted-foreground">La solicitud pasa al equipo o a la herramienta acordada. Consultar disponibilidad y confirmar una cita requiere una integración incluida y probada en el proyecto.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-lg border border-border/50 bg-background/60 p-3.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500 font-bold text-xs">3</span>
                  <div>
                    <strong className="text-foreground">Revisión del proceso:</strong>
                    <p className="text-muted-foreground">El responsable revisa solicitudes, respuestas y excepciones con los registros disponibles. Las métricas y los próximos ajustes se definen según la solución contratada.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="border-t border-border/60 bg-muted/20 py-16 md:py-20">
        <div className="container space-y-12">
          <div className="max-w-3xl space-y-3">
            <Badge className="bg-primary/10 text-primary hover:bg-primary/15 border-none font-semibold">
              Pilares de la Solución
            </Badge>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl text-foreground">
              Diseñado desde cero para la realidad operativa de tu negocio
            </h2>
            <p className="text-base text-muted-foreground">
              Cuatro criterios para definir cada proyecto: información clara, herramientas compatibles, pruebas y responsabilidades de mantenimiento.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {pillars.map((pillar) => {
              const Icon = pillar.icon
              return (
                <Card
                  key={pillar.title}
                  className={`rounded-2xl border ${pillar.border} bg-card/90 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5`}
                >
                  <CardHeader className="space-y-3 pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Icon className="h-6 w-6" />
                      </div>
                      <Badge variant="outline" className="text-xs font-medium">
                        {pillar.badge}
                      </Badge>
                    </div>
                    <div>
                      <CardTitle className="text-xl font-bold text-foreground">{pillar.title}</CardTitle>
                      <p className="text-xs font-semibold text-primary/80 mt-0.5">{pillar.subtitle}</p>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-base leading-relaxed text-muted-foreground">{pillar.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Mission & Vision Bento */}
      <section className="container py-12 sm:py-16 md:py-20">
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="rounded-2xl border-border/70 bg-gradient-to-br from-card via-card to-primary/[0.03] p-5 sm:p-8 shadow-sm">
            <div className="space-y-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-500">
                <Target className="h-5 w-5" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground">Nuestra Misión</h3>
              <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                Democratizar el acceso a inteligencia artificial de nivel empresarial y sistemas de gestión avanzados para negocios de servicios, eliminando fricciones operativas y permitiendo a emprendedores y directores enfocarse en entregar valor y expandir su negocio.
              </p>
            </div>
          </Card>

          <Card className="rounded-2xl border-border/70 bg-gradient-to-br from-card via-card to-cyan-500/[0.03] p-5 sm:p-8 shadow-sm">
            <div className="space-y-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-500">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground">Nuestra Visión</h3>
              <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                Convertirnos en el estándar tecnológico de referencia en el mundo hispanohablante para la automatización comercial omnicanal y gestión operativa B2B, reconocidos por la calidad de nuestros agentes de IA, la estabilidad de la plataforma y la cercanía de nuestro soporte.
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* Company Values */}
      <section className="border-t border-border/60 bg-muted/20 py-16 md:py-20">
        <div className="container space-y-12">
          <div className="max-w-3xl space-y-3">
            <Badge className="bg-primary/10 text-primary hover:bg-primary/15 border-none font-semibold">
              Principios de Marca
            </Badge>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl text-foreground">
              Valores que guían cada línea de código y cada interacción
            </h2>
            <p className="text-base text-muted-foreground">
              La confianza en soluciones tecnológicas se construye con consistencia, cumplimiento riguroso y soporte transparente.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((val) => {
              const Icon = val.icon
              return (
                <Card key={val.title} className="rounded-2xl border-border/70 bg-card/90 shadow-sm transition-transform hover:-translate-y-1">
                  <CardContent className="space-y-3 p-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground">{val.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{val.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contractual and Billing Commitment */}
      <section className="container py-12 sm:py-16 md:py-20">
        <div className="rounded-2xl border border-border/70 bg-gradient-to-r from-card via-card/90 to-background p-5 sm:p-8 md:p-12 shadow-sm">
          <div className="grid gap-8 md:grid-cols-3 items-center">
            <div className="md:col-span-2 space-y-4">
              <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-none font-semibold">
                Compromiso y Transparencia Contractual
              </Badge>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground md:text-3xl">
                Planes y condiciones que puedes revisar antes de contratar
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                Ofrecemos planes trimestrales y anuales en pesos mexicanos (MXN). Revisa el precio, las funciones, los extras y las condiciones vigentes de cancelación, soporte y renovación antes de contratar. Los proyectos a medida se acuerdan en su propuesta.
              </p>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs font-medium text-muted-foreground pt-2">
                <Link href="/legal/terminos-de-servicio" className="text-primary hover:underline flex items-center gap-1 py-1">
                  Términos de servicio <ArrowRight className="h-3 w-3" />
                </Link>
                <span className="hidden sm:inline">·</span>
                <Link href="/legal/cancelacion-y-facturacion" className="text-primary hover:underline flex items-center gap-1 py-1">
                  Política de cancelación <ArrowRight className="h-3 w-3" />
                </Link>
                <span className="hidden sm:inline">·</span>
                <Link href="/legal/privacidad" className="text-primary hover:underline flex items-center gap-1 py-1">
                  Privacidad de datos <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>

            <div className="flex flex-col gap-3 justify-center">
              <Link href="/#pricing">
                <Button className="w-full h-11 bg-indigo-600 hover:bg-indigo-700 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 font-semibold">
                  Explorar planes
                </Button>
              </Link>
              <Link href="mailto:contacto@kinexting.com">
                <Button variant="outline" className="w-full h-11">
                  Contactar al equipo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-border/70 bg-gradient-to-b from-card to-background py-12 sm:py-16 md:py-20 text-center">
        <div className="container max-w-3xl space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight md:text-4xl text-foreground">
            ¿Listo para llevar la atención y gestión de tu empresa al siguiente nivel?
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground md:text-lg">
            Consulta los planes disponibles o escríbenos para revisar qué solución se ajusta a tu proyecto.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-2">
            <Link href="/checkout" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto h-12 sm:h-11 bg-indigo-600 hover:bg-indigo-700 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 font-semibold px-8">
                Comenzar ahora
              </Button>
            </Link>
            <Link href="/#faq" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 sm:h-11">
                Preguntas frecuentes
              </Button>
            </Link>
          </div>
        </div>
      </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-border/70 bg-card/60 py-10 text-xs text-muted-foreground">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Image
              src="/logos/fullBlack.png"
              alt="Kinexting"
              width={100}
              height={26}
              className="h-6 w-auto block dark:hidden"
            />
            <Image
              src="/logos/fullWhite.png"
              alt="Kinexting"
              width={100}
              height={26}
              className="h-6 w-auto hidden dark:block"
            />
            <span className="text-muted-foreground/60">|</span>
            <p>© {new Date().getFullYear()} Kinexting. Todos los derechos reservados.</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link href="/" className="hover:text-foreground transition-colors">
              Inicio
            </Link>
            <Link href="/#pricing" className="hover:text-foreground transition-colors">
              Planes
            </Link>
            <Link href="/legal/terminos-de-servicio" className="hover:text-foreground transition-colors">
              Términos de servicio
            </Link>
            <Link href="/legal/privacidad" className="hover:text-foreground transition-colors">
              Política de privacidad
            </Link>
            <Link href="/legal/cancelacion-y-facturacion" className="hover:text-foreground transition-colors">
              Cancelación y facturación
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}