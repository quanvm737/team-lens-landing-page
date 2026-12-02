import { Check, ShieldCheck, X } from 'lucide-react'
import Reveal from '@/components/Reveal'
import { privacy } from '@/content/landing'

const icons = [Check, X, ShieldCheck]

export default function Privacy() {
  return (
    <section id="privacy" aria-labelledby="privacy-title" className="relative overflow-hidden bg-[#050506] text-white">
      <div className="bg-grid-dark pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute left-1/4 top-1/3 h-[480px] w-[480px] rounded-full bg-indigo-600/10 blur-[140px]" />

      <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
        <Reveal className="mb-12 max-w-2xl">
          <p className="section-label mb-3 text-indigo-300">{privacy.label}</p>
          <h2 id="privacy-title" className="text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
            {privacy.titleTop}
            <br />
            <span className="text-indigo-300">{privacy.titleBottom}</span>
          </h2>
          <p className="mt-5 text-lg text-white/75">{privacy.intro}</p>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-3">
          {privacy.columns.map((c, i) => {
            const Icon = icons[i]
            const accent = c.tone === 'accent'
            return (
              <article
                key={c.title}
                className={`rounded-2xl border p-7 ${
                  accent ? 'border-indigo-400/40 bg-indigo-500/10' : 'border-white/10 bg-white/[0.03]'
                }`}
              >
                <h3 className="flex items-center gap-2.5 text-xl font-bold">
                  <Icon className={`h-5 w-5 ${accent ? 'text-indigo-300' : 'text-white/70'}`} aria-hidden="true" />
                  {c.title}
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {c.items.map((t) => (
                    <li key={t} className="text-[15px] leading-relaxed text-white/80">
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
