import type { Metadata } from 'next'
import { Formulario } from '@/contacto/adaptadores/formulario'
import { Titular } from '@/componentes/titular'
import { CORREO } from '@/contenido/sitio'

export const metadata: Metadata = {
  title: 'Contacto',
  description: 'Escríbele a FilyRincon para proponer un proyecto, probar Navibd, reportar un fallo o pedir algo sobre tus datos.',
}

export default function Contacto() {
  return (
    <main className="formal" id="contenido">
      <Titular titulo="Contacto">Para proponerme un proyecto, probar Navibd, reportar un fallo o pedir algo sobre tus datos.</Titular>
      <section className="parte escribe" aria-labelledby="titulo-escribe">
        <div>
          <h2 id="titulo-escribe">Escríbeme</h2>
          <p>Llena el formulario o escribe a mi correo:</p>
          <p className="correo"><a href={`mailto:${CORREO}`}>{CORREO}</a></p>
        </div>
        <Formulario />
      </section>
    </main>
  )
}
