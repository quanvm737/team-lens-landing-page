import Reveal from './Reveal'

/** Nhãn nhỏ + tiêu đề hai dòng, dòng dưới mang màu nhấn. Viết thường, không in hoa. */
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
      <p className={`section-label mb-3 ${dark ? 'text-indigo-300' : 'text-indigo-700'}`}>{label}</p>
      <h2
        id={id}
        className={`text-3xl font-extrabold leading-tight tracking-tight md:text-5xl ${dark ? 'text-white' : 'text-ink'}`}
      >
        {top}
        <br />
        <span className={dark ? 'text-indigo-300' : 'text-indigo-700'}>{bottom}</span>
      </h2>
    </Reveal>
  )
}
