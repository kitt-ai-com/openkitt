import type { Metadata } from 'next'
import './globals.css'
import { brand, brandCssVars } from '../lib/brand'

export const metadata: Metadata = {
  title: brand.title,
  description: brand.description,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        {/* 브랜드 강조색 주입 — lib/brand.ts 의 accent 한 값으로 전체 테마 제어 */}
        <style>{`:root{${brandCssVars}}`}</style>
      </head>
      <body>{children}</body>
    </html>
  )
}
