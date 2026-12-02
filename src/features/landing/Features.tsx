import SectionHeading from '@/components/SectionHeading'
import { features } from '@/content/landing'

export default function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="bg-paper">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="mb-12">
          <SectionHeading
            id="features-title"
            label={features.label}
            top={features.titleTop}
            bottom={features.titleBottom}
          />
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {features.groups.map((g, gi) => (
            <article key={g.title} className="rounded-2xl border border-neutral-200 bg-white p-7">
              <p className="text-sm font-semibold text-indigo-700">Nhóm {gi + 1}</p>
              <h3 className="mt-1 text-2xl font-extrabold text-ink">{g.title}</h3>
              <p className="mt-1 text-neutral-600">{g.lead}</p>
              <ul className="mt-6 space-y-5 border-t border-neutral-200 pt-6">
                {g.items.map((it) => (
                  <li key={it.title}>
                    <h4 className="font-bold text-ink">{it.title}</h4>
                    <p className="mt-1 text-[15px] leading-relaxed text-neutral-600">{it.body}</p>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
