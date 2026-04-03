import type { Metadata } from 'next'
import { Inter, Nunito_Sans } from 'next/font/google'
import '@/styles/globals.scss'

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-sans',
  display: 'swap',
})

const nunitoSans = Nunito_Sans({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-display',
  weight: ['400', '600', '700', '800'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: '21Crush — реклама на Twitch',
  description: 'Платформа для интеграции рекламы на Twitch по модели CPV',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru" className={`${inter.variable} ${nunitoSans.variable}`}>
      <body>{children}</body>
    </html>
  )
}
