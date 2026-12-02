import SectionHeading from '@/components/SectionHeading'
import { features } from '@/content/landing'

export default function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="bg-paper">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-28">
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="features-title"
            label={features.label}
            top={features.titleTop}
            bottom={features.titleBottom}
          />
          <p className="max-w-xs text-sm leading-relaxed text-neutral-600 md:text-right">{features.aside}</p>
        </div>

        <ul className="divide-y divide-neutral-300/70">
          {features.items.map((f, i) => (
            <li
              key={f.tag}
              className="grid grid-cols-[2rem_1fr] gap-x-4 gap-y-1 py-6 md:grid-cols-[2rem_6rem_1fr_1.2fr] md:items-baseline md:gap-6"
            >
              <span className="font-mono text-[10px] text-neutral-400">{String(i + 1).padStart(2, '0')}</span>
              <span className="hidden text-[10px] font-black uppercase tracking-widest text-indigo-600 md:block">
                {f.tag}
              </span>
              <h3 className="text-base font-bold text-ink">{f.title}</h3>
              <p className="col-start-2 text-sm leading-relaxed text-neutral-600 md:col-start-auto">{f.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
