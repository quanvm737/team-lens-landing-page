import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const sans = Inter({ subsets: ['latin', 'vietnamese'], variable: '--font-sans', display: 'swap' })
const mono = JetBrains_Mono({ subsets: ['latin', 'vietnamese'], variable: '--font-mono', display: 'swap' })

export const metadata: Metadata = {
  title: 'TeamLens — Xem team làm việc với AI coding agent',
  description:
    'Nền tảng tự host giúp leader xem thành viên làm việc với Claude Code và Codex, chấm điểm theo 5 nhóm kỹ năng và kèm cặp đúng chỗ.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${sans.variable} ${mono.variable}`}>
      <body className="bg-paper font-sans text-ink">{children}</body>
    </html>
  )
}
