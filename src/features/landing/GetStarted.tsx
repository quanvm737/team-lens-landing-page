import { ExternalLink } from 'lucide-react'
import CopyCommand from '@/components/CopyCommand'
import SectionHeading from '@/components/SectionHeading'
import { links, start } from '@/content/landing'

export default function GetStarted() {
  return (
    <section id="start" aria-labelledby="start-title" className="bg-paper">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-28">
        <div className="mb-14">
          <SectionHeading id="start-title" label={start.label} top={start.titleTop} bottom={start.titleBottom} />
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {start.cards.map((c) => (
            <article key={c.role} className="rounded-2xl bg-ink p-7 text-white">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-indigo-400">{c.role}</p>
              <h3 className="mt-2 text-2xl font-black">{c.title}</h3>
              <p className="mb-5 mt-2 text-sm text-white/55">{c.note}</p>
              <div className="space-y-2.5">
                {c.commands.map((cmd) => (
                  <CopyCommand key={cmd} command={cmd} />
                ))}
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-sm text-neutral-600">{start.existing}</p>

        <div className="mt-20 grid gap-10 md:grid-cols-12">
          <h3 className="text-2xl font-black text-ink md:col-span-4">{start.faqTitle}</h3>
          <dl className="divide-y divide-neutral-300/70 md:col-span-8">
            {start.faq.map((f) => (
              <div key={f.q} className="py-5">
                <dt className="font-bold text-ink">{f.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-neutral-600">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>

        <a
          href={links.issues}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-800"
        >
          {start.issues}
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
