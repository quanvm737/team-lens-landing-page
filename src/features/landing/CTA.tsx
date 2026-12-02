import { Download, Github } from 'lucide-react'
import { cta, links } from '@/content/landing'

export default function CTA() {
  return (
    <section aria-labelledby="cta-title" className="bg-ink text-white">
      <div className="h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-24 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="section-label mb-4 text-indigo-400">{cta.label}</p>
          <h2 id="cta-title" className="text-5xl font-black leading-[1.1] tracking-tight md:text-6xl">
            {cta.titleTop}
            <br />
            <span className="text-indigo-400">{cta.titleBottom}</span>
          </h2>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <a
            href="#start"
            className="rounded-xl bg-indigo-500 px-7 py-4 text-center text-sm font-bold transition-colors hover:bg-indigo-400"
          >
            {cta.primary}
          </a>
          <a
            href={links.guidePdf}
            download
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-7 py-4 text-sm font-bold transition-colors hover:border-white/50"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            {cta.guide}
          </a>
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-7 py-4 text-sm font-bold transition-colors hover:border-white/50"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            {cta.github}
          </a>
        </div>
      </div>
    </section>
  )
}
