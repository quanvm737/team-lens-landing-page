import Reveal from './Reveal'

/** Nhãn mono + tiêu đề hai dòng, dòng dưới mang màu nhấn. */
export default function SectionHeading({
  label,
  top,
  bottom,
  dark = false,
  id,
}: {
  label: string
  top: string
  bottom: string
  dark?: boolean
  id?: string
}) {
  return (
    <Reveal>
      <p className={`section-label mb-4 ${dark ? 'text-indigo-400' : 'text-indigo-600'}`}>{label}</p>
      <h2
        id={id}
        className={`text-4xl font-black leading-[1.15] tracking-tight md:text-6xl ${dark ? 'text-white' : 'text-ink'}`}
      >
        {top}
        <br />
        <span className={dark ? 'text-indigo-400' : 'text-indigo-600'}>{bottom}</span>
      </h2>
    </Reveal>
  )
}
