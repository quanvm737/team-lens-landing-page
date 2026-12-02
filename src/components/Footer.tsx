import { footer, links, nav } from '@/content/landing'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="bg-[#060607] pb-20 text-white md:pb-0">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-14 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <Logo className="h-6 w-6" />
            <span className="text-xl font-extrabold tracking-tight">TeamLens</span>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-white/65">{footer.tagline}</p>
        </div>
        <nav aria-label="Liên kết chân trang" className="flex flex-wrap gap-x-8 gap-y-3">
          {nav.items.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="text-[15px] text-white/65 hover:text-indigo-300">
              {item.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center justify-between gap-2 border-t border-white/10 py-6 sm:flex-row">
          <p className="text-sm text-white/60">© {new Date().getFullYear()} TeamLens</p>
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-white/60 hover:text-white/90"
          >
            {footer.note}
          </a>
        </div>
      </div>
    </footer>
  )
}
