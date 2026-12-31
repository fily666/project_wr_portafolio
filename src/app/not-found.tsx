import type { Metadata } from 'next'
import Link from 'next/link'
import { Cabeza } from '@/componentes/cabeza'

export const metadata: Metadata = {
  title: 'Esta página no existe',
  description: 'La dirección que abriste no existe en el sitio de FilyRincon.',
}

export default function NoExiste() {
  return (
    <div className="pagina leer formal">
      <div className="letrero">
        <Cabeza />
      </div>
      <main id="contenido">
        <h1>Esta página no existe</h1>
        <p>
          La dirección cambió o está mal escrita. Puedes volver al <Link href="/">inicio</Link>, o ver el <Link href="/portafolio">portafolio</Link>.
        </p>
      </main>
    </div>
  )
}
