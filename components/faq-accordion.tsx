import { ChevronDown } from 'lucide-react'

interface FaqAccordionProps {
  items: { question: string; answer: string }[]
}

/** Native disclosure keeps every answer in the HTML and works without JavaScript. */
export default function FaqAccordion({ items }: FaqAccordionProps) {
  return <div className="w-full space-y-3">{items.map(item => <details key={item.question} className="group rounded-xl border border-slate-200 bg-white/95 px-4 elev-1 dark:border-slate-700 dark:bg-slate-900/80">
    <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-sm font-semibold leading-snug focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 sm:text-base [&::-webkit-details-marker]:hidden">{item.question}<ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" /></summary>
    <p className="pb-4 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">{item.answer}</p>
  </details>)}</div>
}
