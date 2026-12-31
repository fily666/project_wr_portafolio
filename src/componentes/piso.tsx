'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { productoDe } from '@/contenido/productos'

const SITIO = { de: 'FilyRincon', enlaces: [['/terminos', 'Términos de uso'], ['/privacidad', 'Política de privacidad']], aviso: undefined }

/** Cada quien lleva en el pie solo sus propios términos y políticas. */
export function Piso() {
  const { de, enlaces, aviso } = productoDe(usePathname()) ?? SITIO
  return (
    <footer className="piso">
      <h2>{de}</h2>
      <div>
        <ul>{enlaces.map(([ruta, nombre]) => <li key={ruta}><Link href={ruta}>{nombre}</Link></li>)}</ul>
        {aviso && <p>{aviso}</p>}
        <p>© 2026 FilyRincon. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}
