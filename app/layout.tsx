import type { Metadata } from 'next'
import { Lexend } from 'next/font/google'
import './globals.css'

// Lexend font is designed for improved reading performance, especially for dyslexia
const lexend = Lexend({ 
  subsets: ['latin'],
  variable: '--font-lexend',
})

export const metadata: Metadata = {
  title: '🪐 Pluto AI — Accessible Understanding for Every Mind',
  description: 'AI assistant powered by NVIDIA Nemotron-Nano-9B-v2. See the steps. Skip the stress.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={lexend.variable}>
      <body className={`${lexend.className} antialiased`}>{children}</body>
    </html>
  )
}

