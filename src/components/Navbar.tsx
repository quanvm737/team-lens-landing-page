'use client'

import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { hero, nav } from '@/content/landing'
import Logo from './Logo'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed z-50 text-white transition-all duration-300 ${
        scrolled
          ? 'left-3 right-3 top-3 rounded-2xl border border-white/10 bg-ink/90 py-3 shadow-2xl backdrop-blur-md md:left-4 md:right-4'
          : 'left-0 right-0 top-0 py-5'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
        <a href="#home" className="flex items-center gap-2" aria-label="TeamLens, về đầu trang">
          <Logo />
          <span className="text-lg font-black tracking-tight">TeamLens</span>
        </a>

        <nav aria-label="Điều hướng chính" className="hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="relative text-sm font-medium text-white/70 transition-colors after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-indigo-400 after:transition-all hover:text-white hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#start"
            className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-400"
          >
            {hero.primaryCta}
          </a>
        </nav>

        <button
          type="button"
          className="md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Đóng menu' : 'Mở menu'}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Điều hướng chính"
          className="absolute left-3 right-3 top-full mt-2 flex flex-col gap-1 rounded-2xl border border-white/10 bg-black/95 p-4 shadow-2xl md:hidden"
        >
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setOpen(false)}
              className="rounded-lg px-2 py-2.5 text-white/80 hover:bg-white/5 hover:text-white"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#start"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-lg bg-indigo-500 py-3 text-center font-semibold"
          >
            {hero.primaryCta}
          </a>
        </nav>
      )}
    </header>
  )
}
