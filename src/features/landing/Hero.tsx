import { EyeOff, ServerCog, ShieldCheck } from 'lucide-react'
import Image from 'next/image'
import { hero } from '@/content/landing'

const trustIcons = [ShieldCheck, EyeOff, ServerCog]

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-ink text-white">
      <div className="bg-grid-dark pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -right-40 top-20 h-[520px] w-[520px] rounded-full bg-indigo-600/15 blur-[140px]" />

      <div className="relative mx-auto max-w-6xl px-6 pb-14 pt-32 lg:pt-40">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-5 inline-block rounded-full border border-white/15 px-4 py-1.5 text-sm text-white/80">
            {hero.eyebrow}
          </p>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            <span className="block text-balance">{hero.titleTop}</span>
            <span className="block text-balance text-indigo-300">{hero.titleAccent}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{hero.description}</p>

          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <a
              href="#start-leader"
              className="rounded-xl bg-indigo-500 px-7 py-4 text-center text-base font-bold text-white transition-colors hover:bg-indigo-400"
            >
              {hero.leaderCta}
            </a>
            <a
              href="#start-member"
              className="rounded-xl border border-white/25 px-7 py-4 text-center text-base font-bold text-white transition-colors hover:border-white/60"
            >
              {hero.memberCta}
            </a>
          </div>
        </div>

        <figure className="mx-auto mt-14 max-w-5xl">
          <div className="overflow-hidden rounded-xl border border-white/15 bg-white shadow-2xl shadow-indigo-950/40">
            <div className="flex items-center gap-1.5 border-b border-neutral-200 bg-neutral-100 px-3 py-2.5">
              <span className="size-2.5 rounded-full bg-neutral-300" />
              <span className="size-2.5 rounded-full bg-neutral-300" />
              <span className="size-2.5 rounded-full bg-neutral-300" />
            </div>
            <Image
              src="/screens/overview.webp"
              alt={hero.shotAlt}
              width={1440}
              height={900}
              priority
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="h-auto w-full"
            />
          </div>
          <figcaption className="mt-3 text-center text-sm text-white/60">{hero.shotCaption}</figcaption>
        </figure>

        <ul className="mx-auto mt-12 grid max-w-5xl gap-6 border-t border-white/10 pt-10 md:grid-cols-3">
          {hero.trust.map((t, i) => {
            const Icon = trustIcons[i]
            return (
              <li key={t.title} className="flex gap-3">
                <Icon className="mt-1 h-6 w-6 shrink-0 text-indigo-300" aria-hidden="true" />
                <div>
                  <p className="font-bold">{t.title}</p>
                  <p className="text-[15px] text-white/70">{t.body}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
