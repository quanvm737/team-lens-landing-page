import { LineChart, Server, Terminal, UserPlus } from 'lucide-react'
import SectionHeading from '@/components/SectionHeading'
import { how } from '@/content/landing'

const icons = [Server, UserPlus, Terminal, LineChart]

export default function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title" className="bg-ink text-white">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="mb-12">
          <SectionHeading id="how-title" dark label={how.label} top={how.titleTop} bottom={how.titleBottom} />
        </div>

        <ol className="grid gap-4 md:grid-cols-4">
          {how.steps.map((s, i) => {
            const Icon = icons[i]
            return (
              <li key={s.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-200">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold text-white/60">Bước {i + 1}</span>
                </div>
                <p className="mt-5 text-sm font-semibold text-indigo-300">{s.who}</p>
                <h3 className="mt-1 text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/75">{s.body}</p>
              </li>
            )
          })}
        </ol>

        <p className="mt-8 text-center text-[15px] text-white/70">{how.footnote}</p>
        <p className="mt-2 text-center text-sm text-white/60">{how.sessionHint}</p>
      </div>
    </section>
  )
}
