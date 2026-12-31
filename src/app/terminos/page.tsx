import type { Metadata } from 'next'
import Link from 'next/link'
import { Cabeza } from '@/componentes/cabeza'
import { JUEGO } from '@/contenido/sitio'

export const metadata: Metadata = {
  title: 'Términos de uso de este sitio',
  description: 'Las reglas para usar el sitio de FilyRincon: qué puedes hacer, de quién es el contenido y qué no se garantiza.',
}

export default function Terminos() {
  return (
    <div className="pagina leer formal">
      <div className="letrero">
        <Cabeza />
      </div>
      <main id="contenido">
        <h1>Términos de uso de este sitio</h1>
        <p>Vigentes desde el 30 de diciembre de 2026.</p>
        <p>
          Este es el sitio personal de FilyRincon, en Colombia. Presenta su experiencia y sus productos. Al usarlo aceptas estas reglas. Qué pasa con tus datos está en la{' '}
          <Link href="/privacidad">política de privacidad</Link>.
        </p>

        <h2>Qué puedes hacer</h2>
        <p>Puedes leer el sitio, compartir sus enlaces y citar partes cortas si dices de dónde salen.</p>
        <p>No puedes presentar su contenido como tuyo, copiar el sitio completo, dañarlo ni intentar entrar a lo que no es público.</p>

        <h2>El formulario de contacto</h2>
        <p>Escribe con tu propio correo. No envíes claves, publicidad ni datos de otras personas sin su permiso.</p>

        <h2>De quién es</h2>
        <p>Los textos, el diseño, el código y las imágenes son © 2026 FilyRincon. Todos los derechos reservados.</p>
        <p>
          Las letras son de otros autores, con licencia SIL Open Font: <a href="/fuentes/OFL-Barlow.txt">Barlow</a>, <a href="/fuentes/OFL-figtree.txt">Figtree</a>, <a href="/fuentes/OFL-mona-sans.txt">Mona Sans</a> y{' '}
          <a href="/fuentes/OFL-shrikhand.txt">Shrikhand</a>.
        </p>
        <p>Los nombres de otras empresas y tecnologías son marcas de sus dueños. Que aparezcan aquí no quiere decir que respalden este sitio.</p>

        <h2>Los productos</h2>
        <p>
          Cada producto tiene sus propios términos: los de <Link href="/navibd/terminos">Navibd</Link> y los de <a href={`${JUEGO}/legal/terminos.html`}>Salpicón Fresh</a>.
        </p>

        <h2>Lo que no se puede garantizar</h2>
        <p>
          El sitio es informativo: no es una oferta ni un contrato. Puede tener errores, cambiar o dejar de funcionar. Hasta donde la ley lo permita, FilyRincon no responde por los
          daños que eso cause, ni por lo que publiquen los sitios de otros a los que lleva un enlace. Esto no te quita los derechos que la ley les da a los consumidores.
        </p>

        <h2>Cambios y ley aplicable</h2>
        <p>Si estas reglas cambian, aquí se verá la nueva fecha. Se aplican las leyes de Colombia.</p>
      </main>
    </div>
  )
}
