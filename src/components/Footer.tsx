import { footer, links, nav } from '@/content/landing'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="bg-[#060607] text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-14 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <Logo className="h-6 w-6" />
            <span className="text-xl font-black tracking-tight">TeamLens</span>
          </div>
          <p className="max-w-xs font-mono text-xs leading-relaxed text-white/45">{footer.tagline}</p>
        </div>
        <nav aria-label="Liên kết chân trang" className="flex flex-wrap gap-x-8 gap-y-3">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="font-mono text-xs uppercase tracking-wider text-white/45 hover:text-indigo-300"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center justify-between gap-2 border-t border-white/5 py-6 sm:flex-row">
          <p className="font-mono text-xs text-white/35">© {new Date().getFullYear()} TeamLens</p>
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-white/35 hover:text-white/70">
            {footer.note}
          </a>
        </div>
      </div>
    </footer>
  )
}
