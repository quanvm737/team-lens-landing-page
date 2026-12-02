import { ShieldCheck } from 'lucide-react'
import Reveal from '@/components/Reveal'
import { privacy } from '@/content/landing'

export default function Privacy() {
  return (
    <section id="privacy" aria-labelledby="privacy-title" className="relative overflow-hidden bg-[#050506] text-white">
      <div className="bg-grid-dark pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute left-1/4 top-1/3 h-[480px] w-[480px] rounded-full bg-indigo-600/10 blur-[140px]" />
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

      <div className="relative mx-auto grid max-w-6xl gap-14 px-6 py-24 md:py-32 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <p className="section-label mb-6 text-indigo-400">{privacy.label}</p>
          <h2
            id="privacy-title"
            className="font-black uppercase leading-[1.05] tracking-tight"
            style={{ fontSize: 'clamp(2.6rem, 6vw, 5rem)' }}
          >
            {privacy.title[0]}
            <br />
            <span className="text-indigo-400">{privacy.title[1]}</span>
            <br />
            {privacy.title[2]}
          </h2>
          <p className="mt-8 max-w-md text-white/55">{privacy.intro}</p>
        </Reveal>

        <ul className="space-y-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:col-span-6">
          {privacy.promises.map((p) => (
            <li key={p} className="flex gap-4 bg-[#0b0b0d] p-5">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-indigo-400" aria-hidden="true" />
              <span className="text-[14.5px] leading-relaxed text-white/80">{p}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
