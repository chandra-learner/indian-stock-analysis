import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from '@/components/layout/ThemeProvider'
import Navbar from '@/components/layout/Navbar'

export const metadata: Metadata = {
  title: 'StockScope India — Institutional-Grade Stock Analysis',
  description: 'Professional fundamental analysis for Indian equities — NSE/BSE stocks, screener, multibagger finder',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body style={{ fontFamily: "'Inter', ui-sans-serif, system-ui" }}>
        <ThemeProvider>
          <Navbar />
          <main className="min-h-screen bg-gray-50 dark:bg-gray-950 pt-16">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  )
}
