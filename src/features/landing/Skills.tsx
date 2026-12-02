import SectionHeading from '@/components/SectionHeading'
import { skills } from '@/content/landing'

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-28">
        <div className="mb-14">
          <SectionHeading id="skills-title" label={skills.label} top={skills.titleTop} bottom={skills.titleBottom} />
        </div>

        <ol className="grid gap-px overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-200 sm:grid-cols-2 lg:grid-cols-5">
          {skills.items.map((s, i) => (
            <li key={s.title} className="bg-white p-6">
              <span className="font-mono text-[10px] text-indigo-600">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mb-2 mt-6 text-lg font-black leading-tight text-ink">{s.title}</h3>
              <p className="text-[13px] leading-relaxed text-neutral-600">{s.body}</p>
            </li>
          ))}
        </ol>

        <p className="mt-8 max-w-2xl text-sm text-neutral-500">{skills.note}</p>
      </div>
    </section>
  )
}
