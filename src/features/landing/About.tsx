import SectionHeading from '@/components/SectionHeading'
import { about } from '@/content/landing'

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-28">
        <div className="mb-14 grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <SectionHeading id="about-title" label={about.label} top={about.titleTop} bottom={about.titleBottom} />
          </div>
          <p className="text-[15px] leading-relaxed text-neutral-600 md:col-span-5">{about.intro}</p>
        </div>

        <div className="grid overflow-hidden rounded-2xl border border-neutral-200 md:grid-cols-3">
          {about.pillars.map((p, i) => (
            <article
              key={p.tag}
              className={`group relative p-8 transition-colors duration-300 hover:bg-ink ${
                i < about.pillars.length - 1 ? 'border-b border-neutral-200 md:border-b-0 md:border-r' : ''
              }`}
            >
              <div className="mb-10 flex items-start justify-between">
                <span className="font-mono text-[10px] text-neutral-400 group-hover:text-white/30">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400 group-hover:text-indigo-400">
                  {p.tag}
                </span>
              </div>
              <h3 className="mb-3 text-2xl font-black leading-tight text-ink group-hover:text-white">{p.title}</h3>
              <p className="text-sm leading-relaxed text-neutral-600 group-hover:text-white/60">{p.body}</p>
            </article>
          ))}
        </div>

        <dl className="mt-10 grid gap-6 md:grid-cols-3">
          {about.facts.map((f) => (
            <div key={f.value} className="flex flex-col border-t-2 border-neutral-200 pt-5">
              <dt className="order-2 mt-1.5 text-[13px] leading-snug text-neutral-500">{f.label}</dt>
              <dd className="order-1 text-2xl font-black text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
