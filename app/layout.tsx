import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })

export const metadata: Metadata = {
  title: 'Bihar Heritage Explorer - Discover the Rich History and Culture of Bihar',
  description: 'Explore the rich history, vibrant culture, and magnificent heritage sites of Bihar - the cradle of civilization. From ancient Magadha Empire to modern India.',
  keywords: 'Bihar, history, culture, heritage, Nalanda, Buddhism, Magadha, India, tourism, archaeology',
  authors: [{ name: 'Bihar Heritage Explorer Team' }],
  openGraph: {
    title: 'Bihar Heritage Explorer',
    description: 'Discover the Rich History and Culture of Bihar',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}