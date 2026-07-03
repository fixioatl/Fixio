import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.fixiousa.com'),
  title: {
    default: 'FIXIO — Finding Opportunity. Delivering Confidence.',
    template: '%s | FIXIO',
  },
  description:
    'FIXIO is a modern sourcing, procurement intelligence and global supply solutions company. We help businesses discover products, identify trusted suppliers, validate opportunities and simplify procurement from discovery to delivery.',
  keywords: [
    'sourcing',
    'procurement intelligence',
    'global supply solutions',
    'supplier discovery',
    'product intelligence',
    'quality verification',
    'supply chain',
    'FIXIO',
  ],
  authors: [{ name: 'FIXIO' }],
  creator: 'FIXIO',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.fixiousa.com',
    siteName: 'FIXIO',
    title: 'FIXIO — Finding Opportunity. Delivering Confidence.',
    description:
      'A modern sourcing, procurement intelligence and global supply solutions company. Source better. Scale smarter.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FIXIO — Finding Opportunity. Delivering Confidence.',
    description:
      'A modern sourcing, procurement intelligence and global supply solutions company.',
  },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#090512',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} dark bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
