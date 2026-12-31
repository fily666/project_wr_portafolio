import { readFileSync } from 'node:fs'
import type { Metadata } from 'next'
import { Cabeza } from '@/componentes/cabeza'

export const metadata: Metadata = {
  title: 'Política de privacidad de Navibd',
  description: 'Qué datos usa Navibd, a quién le llegan, para qué y cómo borrarlos.',
}

// Es el mismo texto que muestra la app. Se edita en el proyecto de Navibd y se trae con `npm run politica`.
const politica = readFileSync('src/contenido/politica-de-navibd.html', 'utf8')

export default function PrivacidadDeNavibd() {
  return (
    <div className="pagina leer">
      <div className="letrero">
        <Cabeza />
      </div>
      <main id="contenido" dangerouslySetInnerHTML={{ __html: politica }} />
    </div>
  )
}
