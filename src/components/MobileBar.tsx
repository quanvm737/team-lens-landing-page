'use client'

import { useEffect, useState } from 'react'
import { mobileBar } from '@/content/landing'

/**
 * Thanh nút cố định cuối màn hình điện thoại. Hiện sau khi cuộn qua phần đầu,
 * ẩn khi mục "Bắt đầu" đã nằm trong màn hình (khi đó đã có nút ngay trên trang).
 */
export default function MobileBar() {
  const [pastHero, setPastHero] = useState(false)
  const [inStart, setInStart] = useState(false)

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const target = document.getElementById('start')
    const observer = target
      ? new IntersectionObserver(([entry]) => setInStart(entry.isIntersecting), { threshold: 0.05 })
      : null
    if (target && observer) observer.observe(target)

    return () => {
      window.removeEventListener('scroll', onScroll)
      observer?.disconnect()
    }
  }, [])

  const visible = pastHero && !inStart

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md transition-transform duration-300 md:hidden ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="grid grid-cols-2 gap-3">
        <a
          href="#start-leader"
          tabIndex={visible ? 0 : -1}
          className="rounded-xl bg-indigo-500 py-3 text-center text-[15px] font-bold text-white"
        >
          {mobileBar.leader}
        </a>
        <a
          href="#start-member"
          tabIndex={visible ? 0 : -1}
          className="rounded-xl border border-white/25 py-3 text-center text-[15px] font-bold text-white"
        >
          {mobileBar.member}
        </a>
      </div>
    </div>
  )
}
