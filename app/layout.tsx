import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ReplyFlow - 인스타그램 댓글 답글 자동 생성',
  description: '인플루언서를 위한 AI 댓글 답글 생성기. 당신의 스타일로 팬들과 소통하세요.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  )
}
