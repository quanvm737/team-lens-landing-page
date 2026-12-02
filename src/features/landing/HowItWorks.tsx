import SectionHeading from '@/components/SectionHeading'
import { how } from '@/content/landing'

export default function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title" className="bg-ink text-white">
      <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-28">
        <div className="mb-14">
          <SectionHeading id="how-title" dark label={how.label} top={how.titleTop} bottom={how.titleBottom} />
        </div>

        <ol className="grid overflow-hidden rounded-2xl border border-white/10 md:grid-cols-4">
          {how.steps.map((s, i) => (
            <li
              key={s.title}
              className={`group p-7 transition-colors duration-300 hover:bg-indigo-500 ${
                i < how.steps.length - 1 ? 'border-b border-white/10 md:border-b-0 md:border-r' : ''
              }`}
            >
              <span className="font-mono text-[10px] text-white/30 group-hover:text-white/70">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mb-3 mt-8 text-3xl font-black">{s.title}</h3>
              <p className="text-[13px] leading-relaxed text-white/55 group-hover:text-white/90">{s.body}</p>
            </li>
          ))}
        </ol>

        <p className="mt-8 text-center font-mono text-xs text-white/35">{how.footnote}</p>
      </div>
    </section>
  )
}
