import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { Piso } from '@/componentes/piso'
import { SITIO } from '@/contenido/sitio'
import './globals.css'

const barlow = localFont({ src: './fuentes/BarlowCondensed-Bold.ttf', weight: '700', variable: '--barlow', adjustFontFallback: false })
const figtree = localFont({ src: './fuentes/figtree.woff2', weight: '300 900', variable: '--figtree' })
const mona = localFont({ src: './fuentes/mona-sans.woff2', weight: '200 900', variable: '--mona', declarations: [{ prop: 'font-stretch', value: '75% 125%' }] })
const shrikhand = localFont({ src: './fuentes/shrikhand.woff2', weight: '400', variable: '--shrikhand', preload: false, adjustFontFallback: false })

export const metadata: Metadata = {
  metadataBase: new URL(SITIO),
  title: { default: 'FilyRincon: desarrollo de software y analítica de datos', template: '%s | FilyRincon' },
  description: 'Desarrollo de software y analítica de datos, desde Bogotá. Áreas de experiencia, stack y portafolio de FilyRincon: Navibd y Salpicón Fresh.',
  authors: [{ name: 'FilyRincon' }],
  openGraph: { siteName: 'FilyRincon', locale: 'es_CO', type: 'website' },
  twitter: { card: 'summary_large_image' },
}
export const viewport: Viewport = { themeColor: '#001d33' }

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CO" className={`${barlow.variable} ${figtree.variable} ${mona.variable} ${shrikhand.variable}`}>
      <body>
        <a className="salta" href="#contenido">Ir al contenido</a>
        {children}
        <Piso />
      </body>
    </html>
  )
}
