import type { Metadata, Viewport } from 'next'
import { Instrument_Sans } from 'next/font/google'
import './globals.css'

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-instrument',
})

export const metadata: Metadata = {
  title: { default: 'JannyTheDesigner — Ideas into impact', template: '%s | JannyTheDesigner' },
  description: 'The multidisciplinary portfolio of Ahmed Janny Daud: design, development, strategy and creative direction.',
}
export const viewport: Viewport = { themeColor: '#E4EEF0' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="bg-background"><body className={`${instrumentSans.variable} font-sans antialiased`}>{children}</body></html>
}
