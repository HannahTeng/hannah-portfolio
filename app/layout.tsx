import type { Metadata, Viewport } from 'next'
import { Rethink_Sans } from 'next/font/google'
import './globals.css'

const sans = Rethink_Sans({ subsets: ['latin'], variable: '--font', display: 'swap' })

const title = 'Hannah Teng | Forward-deployed engineer'
const description =
  'Hannah (Zihan) Teng builds AI agents that people use every day at work, from Alzheimer’s research to warehouse operations. MS Data Science in Health, UCLA.'

export const metadata: Metadata = {
  metadataBase: new URL('https://hannahteng.com'),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { title, description, type: 'website', url: '/', images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Hannah Teng' }] },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = { themeColor: '#a51e0b', colorScheme: 'light' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body>{children}</body>
    </html>
  )
}
