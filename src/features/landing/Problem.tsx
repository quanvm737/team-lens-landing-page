import { Check, X } from 'lucide-react'
import SectionHeading from '@/components/SectionHeading'
import { problem } from '@/content/landing'

export default function Problem() {
  return (
    <section id="problem" aria-labelledby="problem-title" className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="mb-12">
          <SectionHeading id="problem-title" label={problem.label} top={problem.titleTop} bottom={problem.titleBottom} />
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-7">
            <h3 className="text-xl font-bold text-neutral-700">{problem.beforeTitle}</h3>
            <ul className="mt-5 space-y-4">
              {problem.before.map((t) => (
                <li key={t} className="flex gap-3 text-neutral-700">
                  <X className="mt-1 h-5 w-5 shrink-0 text-neutral-500" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-indigo-200 bg-indigo-50 p-7">
            <h3 className="text-xl font-bold text-indigo-900">{problem.afterTitle}</h3>
            <ul className="mt-5 space-y-4">
              {problem.after.map((t) => (
                <li key={t} className="flex gap-3 text-ink">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-indigo-700" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
