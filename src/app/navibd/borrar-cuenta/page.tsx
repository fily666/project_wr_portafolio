import type { Metadata } from 'next'
import Link from 'next/link'
import { Cabeza } from '@/componentes/cabeza'
import { CORREO } from '@/contenido/sitio'

export const metadata: Metadata = {
  title: 'Borrar tu cuenta de Navibd',
  description: 'Cómo borrar tu cuenta de Navibd y sus datos sin instalar la app, qué se borra y qué no.',
}

export default function BorrarCuenta() {
  return (
    <div className="pagina leer">
      <div className="letrero">
        <Cabeza />
      </div>
      <main id="contenido">
        <h1>Borrar tu cuenta de Navibd</h1>
        <p>Navibd es una app de FilyRincon. Puedes borrar tu cuenta gratis y sin instalar la app otra vez.</p>
        <section className="destaca">
          <h2>Pídelo por correo</h2>
          <p>Escribe desde el mismo correo de Google con el que entras a Navibd. Así sé que la cuenta es tuya.</p>
          <p className="acciones">
            <a
              className="boton"
              href={`mailto:${CORREO}?subject=Borrar%20mi%20cuenta%20de%20Navibd&body=Quiero%20borrar%20mi%20cuenta%20de%20Navibd%20y%20los%20datos%20que%20guarda.%20Escribo%20desde%20el%20correo%20con%20el%20que%20entro.`}
            >
              Pedir que borren mi cuenta
            </a>
          </p>
          <p>
            Si el botón no abre tu correo, usa el <Link href="/contacto?motivo=borrar-navibd">formulario de contacto</Link>: te escribiré al correo que pongas para confirmar que la cuenta es tuya. También
            puedes escribir a <b>{CORREO}</b> con el asunto «Borrar mi cuenta de Navibd». Te respondo cuando esté borrada, en máximo 15 días hábiles.
          </p>
        </section>
        <h2>Si todavía tienes la app</h2>
        <p>Se borra en el momento:</p>
        <ol>
          <li>
            Abre Navibd y entra a <b>Perfil</b>.
          </li>
          <li>
            Toca <b>Tu cuenta</b>.
          </li>
          <li>
            Toca <b>Borrar mi cuenta</b> y confirma.
          </li>
        </ol>
        <p>Desinstalar Navibd no borra la cuenta.</p>
        <h2>Qué se borra</h2>
        <ul>
          <li>Tu nombre y tu correo.</li>
          <li>El número con el que Google identifica tu cuenta.</li>
          <li>Las sesiones abiertas en todos tus teléfonos.</li>
        </ul>
        <p>Es todo lo que Navibd guarda de ti en su servidor. No se conserva una copia y no se puede deshacer: para usar Navibd otra vez tendrías que crear una cuenta nueva.</p>
        <h2>Qué no se borra</h2>
        <ul>
          <li>
            <b>Lo que está en tu teléfono:</b> tus lugares, la clave de la band y las calles ya bajadas. Se borran al desinstalar Navibd.
          </li>
          <li>
            <b>Lo que recibieron los servicios de mapas, rutas y búsqueda.</b> Cada uno sigue su propia política, y Navibd no puede borrarlo allá.
          </li>
          <li>
            <b>Lo que hayas enviado por correo para pedir ayuda.</b> Se borra a más tardar a los 90 días, o antes si lo pides en el mismo mensaje.
          </li>
          <li>
            <b>Lo que envíes en el formulario de este sitio,</b> también para pedir el borrado. Cuánto dura está en la <Link href="/privacidad">política del sitio</Link>.
          </li>
        </ul>
        <p>
          El detalle está en la <Link href="/navibd/privacidad">política de privacidad</Link>.
        </p>
      </main>
    </div>
  )
}
