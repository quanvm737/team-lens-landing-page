import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const sans = Inter({ subsets: ['latin', 'vietnamese'], variable: '--font-sans', display: 'swap' })

const title = 'TeamLens: biết nhóm dùng AI viết code ra sao, ai cần được chỉ thêm'
const description =
  'TeamLens đọc các cuộc trò chuyện giữa thành viên và trợ lý AI, tự chấm điểm và chỉ cho trưởng nhóm thấy chỗ cần kèm cặp. Mật khẩu được xóa ngay trên máy từng người.'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title,
  description,
  openGraph: {
    title,
    description,
    type: 'website',
    locale: 'vi_VN',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'TeamLens' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og.png'] },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0b',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={sans.variable}>
      <body className="bg-paper font-sans text-ink">{children}</body>
    </html>
  )
}
