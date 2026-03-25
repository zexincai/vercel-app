import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'macOS Desktop',
  description: 'A macOS-inspired interactive desktop built with Next.js',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh" className="h-full">
      <body className="h-full overflow-hidden">{children}</body>
    </html>
  )
}
