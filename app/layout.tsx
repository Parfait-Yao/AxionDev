import type { Metadata } from 'next'
import { Space_Grotesk, Syne } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme/ThemeProvider'

// Polices via next/font — jamais de lien Google Fonts dans <head>
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Axiondev — Agence de Développement Numérique',
    template: '%s | Axiondev',
  },
  description:
    'Axiondev conçoit et développe des sites web, applications web, e-commerce, logiciels de gestion et systèmes back-office pour propulser votre activité digitale.',
  keywords: [
    'développement web', 'agence digitale', 'Next.js', 'React', 'application web',
    'e-commerce', 'logiciel de gestion', 'back-office', 'Abidjan', 'Côte d\'Ivoire',
    'site vitrine', 'Axiondev',
  ],
  authors: [{ name: 'Axiondev', url: 'https://axiondev.com' }],
  creator: 'Axiondev',
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://axiondev.com',
    siteName: 'Axiondev',
    title: 'Axiondev — Agence de Développement Numérique',
    description: 'Sites web, applications, e-commerce et logiciels sur mesure. Axiondev propulse votre transformation digitale.',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Axiondev — Agence Digitale',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Axiondev — Agence de Développement Numérique',
    description: 'Sites web, applications, e-commerce et logiciels sur mesure.',
    creator: '@axiondev',
  },
  robots: {
    index: true,
    follow: true,
  },
}

interface RootLayoutProps {
  children: React.ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    // suppressHydrationWarning évite le FOUC avec next-themes
    <html lang="fr" suppressHydrationWarning className={`${spaceGrotesk.variable} ${syne.variable}`}>
      <body className={`${spaceGrotesk.className} antialiased`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
