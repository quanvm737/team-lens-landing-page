'use client'

import { Check, Copy } from 'lucide-react'
import { useState } from 'react'

/** Một dòng lệnh kèm nút sao chép. */
export default function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Trình duyệt chặn clipboard: người dùng vẫn chọn và chép tay được.
    }
  }

  return (
    <div className="group flex items-start gap-3 rounded-lg border border-white/10 bg-black/40 p-3">
      <code className="flex-1 break-all font-mono text-[12.5px] leading-relaxed text-white/85">{command}</code>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? 'Đã sao chép' : 'Sao chép lệnh'}
        className="shrink-0 rounded-md border border-white/10 p-1.5 text-white/60 transition-colors hover:border-indigo-400/60 hover:text-white"
      >
        {copied ? <Check className="h-3.5 w-3.5 text-indigo-300" /> : <Copy className="h-3.5 w-3.5" />}
      </button>
    </div>
  )
}
