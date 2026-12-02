'use client'

import Image from 'next/image'
import { useRef, useState, type KeyboardEvent } from 'react'

export type GalleryItem = { id: string; title: string; body: string; alt: string }

/** Tab chọn màn hình + ảnh lớn. Mũi tên chuyển tab. Trên điện thoại tab cuộn ngang. */
export default function ScreenGallery({ items, tabsLabel }: { items: GalleryItem[]; tabsLabel: string }) {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const current = items[active]

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const next = (active + step + items.length) % items.length
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[16rem_1fr] lg:gap-8">
      <div
        role="tablist"
        aria-label={tabsLabel}
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
        className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0"
      >
        {items.map((item, i) => {
          const selected = i === active
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`screen-tab-${item.id}`}
              aria-selected={selected}
              aria-controls="screen-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={`shrink-0 rounded-lg border px-4 py-3 text-left transition-colors ${
                selected
                  ? 'border-indigo-300 bg-indigo-50 text-ink'
                  : 'border-transparent text-neutral-600 hover:bg-neutral-100 hover:text-ink'
              }`}
            >
              <span className="block whitespace-nowrap text-[15px] font-bold lg:whitespace-normal">{item.title}</span>
              <span className="mt-0.5 hidden text-sm leading-snug text-neutral-600 lg:block">{item.body}</span>
            </button>
          )
        })}
      </div>

      <div
        id="screen-panel"
        role="tabpanel"
        aria-labelledby={`screen-tab-${current.id}`}
        className="lg:sticky lg:top-24 lg:self-start"
      >
        <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-xl shadow-neutral-900/5">
          <div className="flex items-center gap-1.5 border-b border-neutral-200 bg-neutral-50 px-3 py-2.5">
            <span className="size-2.5 rounded-full bg-neutral-300" />
            <span className="size-2.5 rounded-full bg-neutral-300" />
            <span className="size-2.5 rounded-full bg-neutral-300" />
          </div>
          <Image
            key={current.id}
            src={`/screens/${current.id}.webp`}
            alt={current.alt}
            width={1440}
            height={900}
            sizes="(min-width: 1152px) 840px, 100vw"
            className="h-auto w-full"
          />
        </div>
        <p className="mt-3 text-[15px] text-neutral-700 lg:hidden">{current.body}</p>
      </div>
    </div>
  )
}
