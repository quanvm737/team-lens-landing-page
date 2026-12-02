import SectionHeading from '@/components/SectionHeading'
import { skills } from '@/content/landing'

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="mb-12">
          <SectionHeading id="skills-title" label={skills.label} top={skills.titleTop} bottom={skills.titleBottom} />
        </div>

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {skills.items.map((s, i) => (
            <li key={s.title} className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
              <span className="flex size-8 items-center justify-center rounded-full bg-indigo-700 text-sm font-bold text-white">
                {i + 1}
              </span>
              <h3 className="mb-2 mt-4 text-lg font-bold leading-tight text-ink">{s.title}</h3>
              <p className="text-[15px] leading-relaxed text-neutral-600">{s.body}</p>
            </li>
          ))}
        </ol>

        <p className="mt-8 max-w-2xl text-[15px] text-neutral-600">{skills.note}</p>
      </div>
    </section>
  )
}
