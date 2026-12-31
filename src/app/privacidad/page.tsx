import type { Metadata } from 'next'
import Link from 'next/link'
import { Cabeza } from '@/componentes/cabeza'
import { CORREO, JUEGO } from '@/contenido/sitio'

export const metadata: Metadata = {
  title: 'Política de privacidad de este sitio',
  description: 'Qué pasa con lo que envías en el formulario del sitio de FilyRincon y cómo borrarlo.',
}

export default function Privacidad() {
  return (
    <div className="pagina leer formal">
      <div className="letrero">
        <Cabeza />
      </div>
      <main id="contenido">
        <h1>Política de privacidad de este sitio</h1>
        <p>Vigente desde el 30 de diciembre de 2026.</p>
        <p>
          Aquí dice qué pasa con lo que envías en el formulario. Cada producto tiene su propia política: la de <Link href="/navibd/privacidad">Navibd</Link> y la de{' '}
          <a href={`${JUEGO}/legal/privacidad.html`}>Salpicón Fresh</a>.
        </p>

        <h2>Quién responde por tus datos</h2>
        <p>
          FilyRincon, en Colombia. Escribe a <a href={`mailto:${CORREO}`}>{CORREO}</a>. El nombre completo, la dirección y el teléfono del responsable son los mismos de la{' '}
          <Link href="/navibd/privacidad">política de Navibd</Link>.
        </p>

        <h2>Qué se guarda y para qué</h2>
        <ul>
          <li>
            <b>El motivo, tu correo y tu mensaje,</b> para responderte y resolver lo que pides.
          </li>
          <li>
            <b>La fecha y la hora,</b> que también sirven de prueba de que lo autorizaste.
          </li>
          <li>
            <b>Una huella de tu conexión a internet,</b> para frenar los envíos en masa. No es tu dirección IP, pero quien administra el sitio podría averiguarla con ella.
          </li>
        </ul>
        <p>Si no usas el formulario, no se guarda nada tuyo. El sitio no usa cookies, no tiene publicidad y no mide tus visitas.</p>

        <h2>Quién más participa</h2>
        <ul>
          <li>
            <b>Supabase</b> guarda los mensajes. Consulta <a href="https://supabase.com/privacy">su política</a>.
          </li>
          <li>
            <b>Vercel</b> publica el sitio y, como cualquier servicio de internet, recibe tu dirección IP. Consulta{' '}
            <a href="https://vercel.com/legal/privacy-policy">su política</a>.
          </li>
        </ul>
        <p>
          Sus servidores pueden estar fuera de Colombia. Al marcar la casilla del formulario autorizas que tus datos se guarden allí. No se los entrego a nadie más, salvo que lo
          ordene una autoridad.
        </p>

        <h2>Cuánto tiempo</h2>
        <p>Los mensajes sirven máximo 90 días, y la huella de la conexión, una hora. Pasado ese tiempo se eliminan la próxima vez que alguien use el formulario.</p>

        <h2>Tus derechos</h2>
        <p>
          La Ley 1581 de 2012 te permite conocer, actualizar, corregir y borrar tus datos, pedir prueba de que los autorizaste, saber cómo se han usado y retirar tu autorización.
          Todo es gratis: escribe al correo de arriba. Las consultas se responden en máximo 10 días hábiles y los reclamos en máximo 15.
        </p>
        <p>
          Si no quedas conforme, puedes acudir a la <a href="https://www.sic.gov.co/">Superintendencia de Industria y Comercio</a>.
        </p>

        <h2>Menores de edad</h2>
        <p>Si tienes menos de 18 años, pídele a tu mamá, a tu papá o a tu acudiente que escriba por ti.</p>

        <h2>Cambios</h2>
        <p>Si esta política cambia, aquí se verá la nueva fecha.</p>
      </main>
    </div>
  )
}
