'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { productoDe } from '@/contenido/productos'
import { MENU } from '@/contenido/sitio'

/** El menú, que marca la página abierta. En el inicio no se repite el nombre: ya es el título. */
export function Cabeza() {
  const pagina = usePathname()
  return (
    <header className="cabeza">
      {pagina !== '/' && <Link className="marca" href="/">FilyRincon</Link>}
      <nav aria-label="Principal">
        {MENU.map(([ruta, nombre]) => (
          <Link key={ruta} href={ruta} aria-current={ruta === pagina ? 'page' : ruta === '/portafolio' && productoDe(pagina) ? 'true' : undefined}>{nombre}</Link>
        ))}
      </nav>
    </header>
  )
}
