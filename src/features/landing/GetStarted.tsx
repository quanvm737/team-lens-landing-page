import { ChevronDown, Clock, ExternalLink, FileDown } from 'lucide-react'
import CopyCommand from '@/components/CopyCommand'
import SectionHeading from '@/components/SectionHeading'
import { links, start } from '@/content/landing'

function Meta({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-2">
      {items.map((m) => (
        <li
          key={m}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-sm text-white/80"
        >
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          {m}
        </li>
      ))}
    </ul>
  )
}

export default function GetStarted() {
  const { leader, member } = start
  return (
    <section id="start" aria-labelledby="start-title" className="bg-paper">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="mb-12">
          <SectionHeading id="start-title" label={start.label} top={start.titleTop} bottom={start.titleBottom} />
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <article id={leader.id} className="scroll-mt-24 rounded-2xl bg-ink p-7 text-white">
            <p className="text-sm font-semibold text-indigo-300">{leader.role}</p>
            <h3 className="mt-1 text-2xl font-extrabold">{leader.title}</h3>
            <Meta items={leader.meta} />

            <p className="mt-6 text-sm font-semibold text-white/80">{leader.needsTitle}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px] text-white/80">
              {leader.needs.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>

            <p className="mt-5 rounded-lg border border-amber-300/30 bg-amber-300/10 px-4 py-3 text-[15px] text-amber-100">
              {leader.help}
            </p>

            <p className="mb-2 mt-6 text-sm font-semibold text-white/80">{leader.commandLabel}</p>
            <div className="space-y-2.5">
              {leader.commands.map((c) => (
                <CopyCommand key={c} command={c} />
              ))}
            </div>
            <p className="mt-5 text-[15px] text-white/75">{leader.after}</p>
          </article>

          <article id={member.id} className="scroll-mt-24 rounded-2xl bg-ink p-7 text-white">
            <p className="text-sm font-semibold text-indigo-300">{member.role}</p>
            <h3 className="mt-1 text-2xl font-extrabold">{member.title}</h3>
            <Meta items={member.meta} />

            <p className="mt-6 text-sm font-semibold text-white/80">{member.needsTitle}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px] text-white/80">
              {member.needs.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>

            <ol className="mt-6 space-y-5">
              {member.steps.map((s, i) => (
                <li key={s.command} className="flex gap-3">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-indigo-500 text-sm font-bold">
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="mb-2 text-[15px] text-white/85">{s.label}</p>
                    <CopyCommand command={s.command} />
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-[15px] text-white/75">{member.after}</p>
          </article>
        </div>

        <div className="mt-6 flex flex-col gap-3 text-[15px] text-neutral-700 sm:flex-row sm:items-center sm:justify-between">
          <p>{start.existing}</p>
          <a
            href={links.guidePdf}
            download
            className="inline-flex items-center gap-2 font-semibold text-indigo-700 hover:text-indigo-900"
          >
            <FileDown className="h-4 w-4" aria-hidden="true" />
            {start.guide}
          </a>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-12">
          <h3 className="text-2xl font-extrabold text-ink md:col-span-4">{start.faqTitle}</h3>
          <div className="space-y-3 md:col-span-8">
            {start.faq.map((f) => (
              <details key={f.q} className="group rounded-xl border border-neutral-200 bg-white px-5 py-4">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-bold text-ink [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronDown
                    className="mt-1 h-5 w-5 shrink-0 text-neutral-500 transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-[15px] leading-relaxed text-neutral-700">{f.a}</p>
              </details>
            ))}
          </div>
        </div>

        <a
          href={links.issues}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-2 text-[15px] font-semibold text-indigo-700 hover:text-indigo-900"
        >
          {start.issues}
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
