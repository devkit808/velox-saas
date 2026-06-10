import type { Metadata, Viewport } from 'next'
import { Inter, DM_Serif_Display } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const serif = DM_Serif_Display({
  weight: '400',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
})

export const viewport: Viewport = { themeColor: '#faf8f4' }

export const metadata: Metadata = {
  metadataBase: new URL('https://veloxai.co'),
  title: {
    default: 'Velox — AI Content Engine',
    template: '%s | Velox',
  },
  description:
    'Velox helps marketing teams and founders write 10x more content in a fraction of the time. AI-powered blog posts, ad copy, emails, and landing pages — ready in seconds.',
  keywords: [
    'AI writing tool',
    'AI copywriting',
    'AI content generator',
    'blog post writer AI',
    'marketing copy AI',
    'content marketing automation',
    'GPT writing assistant',
  ],
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    url: 'https://veloxai.co',
    title: 'Velox — AI Content Engine',
    description: 'Write 10x more content. 10x less effort. Powered by AI.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Velox — AI Content Engine',
    description: 'Write 10x more content. 10x less effort.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${serif.variable}`}>
      <body className="bg-cream text-ink antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
