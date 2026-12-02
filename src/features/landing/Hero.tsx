import { ArrowRight } from 'lucide-react'
import DashboardMock from '@/components/DashboardMock'
import { hero } from '@/content/landing'

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[min(100svh,960px)] flex-col overflow-hidden bg-ink text-white">
      <div className="bg-grid-dark pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -right-40 top-20 h-[520px] w-[520px] rounded-full bg-indigo-600/15 blur-[140px]" />
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />

      <div className="relative mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 px-6 pb-16 pt-32 lg:grid-cols-12 lg:pt-40">
        {/* Tiêu đề tĩnh: đọc được ngay khi tải trang */}
        <div className="lg:col-span-7">
          <p className="mb-6 border-l-2 border-indigo-500 pl-3 font-mono text-[11px] uppercase tracking-[0.25em] text-white/60">
            {hero.label}
          </p>
          <h1
            className="font-black uppercase leading-[1.08] tracking-tight"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.25rem)' }}
          >
            {hero.titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            <span className="block text-indigo-400">{hero.titleAccent}</span>
          </h1>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-white/60 lg:text-lg">{hero.description}</p>

          <ul className="mt-8 flex flex-wrap gap-2.5">
            {hero.tags.map((t) => (
              <li
                key={t}
                className="rounded-sm border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-widest text-white/60"
              >
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <a
              href="#start"
              className="group inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-indigo-400"
            >
              {hero.primaryCta}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#features"
              className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-300 underline-offset-4 hover:text-white hover:underline"
            >
              {hero.secondaryCta}
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <DashboardMock />
        </div>
      </div>

      {/* Thanh số liệu tĩnh, mọi số đều có nguồn trong repo TeamLens */}
      <div className="relative border-t border-white/5 bg-black/50">
        <dl className="mx-auto grid max-w-6xl grid-cols-3 divide-x divide-white/5 px-6">
          {hero.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse items-center gap-1 py-6 text-center">
              <dt className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/40 md:text-[10.5px]">
                {s.label}
              </dt>
              <dd className="text-3xl font-black leading-none md:text-5xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
