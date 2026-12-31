import type { Metadata } from 'next'
import Link from 'next/link'
import { Cabeza } from '@/componentes/cabeza'
import { CORREO } from '@/contenido/sitio'

export const metadata: Metadata = {
  title: 'Términos de uso de Navibd',
  description: 'Las reglas para usar Navibd: qué esperar del mapa, cómo usarla al moverte y de quién es.',
}

export default function Terminos() {
  return (
    <div className="pagina leer">
      <div className="letrero">
        <Cabeza />
      </div>
      <main id="contenido">
        <h1>Términos de uso de Navibd</h1>
        <p>Vigentes desde el 30 de diciembre de 2026.</p>
        <p>
          Navibd es una app de FilyRincon que muestra en una band Xiaomi el mapa de donde estás y la ruta a tu destino. Al usarla aceptas estas reglas. Qué pasa con tus datos está
          en la <Link href="/navibd/privacidad">política de privacidad</Link>. Si no estás de acuerdo, no la uses.
        </p>

        <h2>Quién la puede usar</h2>
        <p>
          Navibd está pensada para personas de 18 años o más. Para usarla entras con tu cuenta de Google. Puedes <Link href="/navibd/borrar-cuenta">borrar tu cuenta</Link> cuando
          quieras.
        </p>

        <h2>Cuando te mueves</h2>
        <ul>
          <li>
            <b>Las señales de tránsito, las autoridades y lo que ves en la vía mandan</b> sobre lo que diga Navibd.
          </li>
          <li>Escoge el destino y cambia los ajustes con el vehículo detenido.</li>
          <li>No uses los gestos de la band ni mires el teléfono mientras manejas.</li>
          <li>Quien maneja responde por hacerlo con cuidado y por cumplir las normas de tránsito.</li>
        </ul>

        <h2>Qué esperar del mapa y de las rutas</h2>
        <ul>
          <li>Las calles, los lugares, las rutas y los límites de velocidad salen de datos abiertos. Pueden estar incompletos, viejos o equivocados.</li>
          <li>Los tiempos no cuentan el tráfico, los cierres ni el clima.</li>
          <li>La ubicación depende del GPS de tu teléfono, y falla bajo techo, en túneles o entre edificios altos.</li>
          <li>No uses Navibd como única guía en una emergencia ni donde perderte sea un peligro.</li>
        </ul>

        <h2>La band y otros servicios</h2>
        <ul>
          <li>Navibd es independiente: no la hacen ni la respaldan Xiaomi ni Google.</li>
          <li>Está probada con la Xiaomi Smart Band 11. Un cambio de la band, de Mi Fitness o de Android puede hacer que deje de funcionar.</li>
          <li>El archivo de registros de Mi Fitness, de donde sale la clave de tu band, trae datos de tu cuenta de Xiaomi. No se lo envíes a nadie y bórralo al terminar.</li>
          <li>Usa Navibd solo con una band tuya, o con permiso de su dueño.</li>
          <li>Los mapas, las rutas y la búsqueda dependen de otros servicios, que pueden fallar o cambiar.</li>
        </ul>

        <h2>Cuánto cuesta</h2>
        <p>
          Durante las pruebas Navibd es gratis y no tiene publicidad. Si eso cambia, la app te lo dirá antes, y nunca se te cobrará algo que no hayas aceptado. Tu operador puede
          cobrarte los datos que uses.
        </p>

        <h2>Lo que no se permite</h2>
        <ul>
          <li>Usar Navibd para seguir a alguien sin su permiso o para algo ilegal.</li>
          <li>Atacar su servidor, sobrecargarlo o intentar entrar a cuentas ajenas.</li>
          <li>Copiar, modificar, vender o publicar Navibd sin permiso escrito, salvo en lo que la ley permita.</li>
        </ul>
        <p>Si alguien no cumple, su cuenta se puede cerrar.</p>

        <h2>De quién es</h2>
        <p>El código, los textos, los iconos y el diseño propios de Navibd son de FilyRincon. Estas piezas son de otros y conservan su licencia:</p>
        <ul>
          <li>
            <a href="https://github.com/TouchTechClub/openmemeband">OpenMemeBand</a>, © 2026 TouchTechClub y colaboradores: MIT.
          </li>
          <li>SDK de Xiaomi, © 2024 Xiaomi Corporation: Apache 2.0.</li>
          <li>
            Biblioteca estándar de <a href="https://kotlinlang.org/">Kotlin</a>, © 2010-2024 JetBrains s.r.o. y colaboradores: Apache 2.0.
          </li>
          <li>
            Datos del mapa y de las rutas: <a href="https://www.openstreetmap.org/copyright">© colaboradores de OpenStreetMap</a>, bajo ODbL, con el esquema de{' '}
            <a href="https://openmaptiles.org/">© OpenMapTiles</a>.
          </li>
        </ul>
        <p>
          El texto completo de las licencias está en la app, en <b>Acerca de Navibd</b>.
        </p>

        <h2>Lo que no se puede garantizar</h2>
        <p>
          Navibd está en pruebas y se ofrece como está. Puede fallar, cortarse, gastar batería o dejar de funcionar. Hasta donde la ley lo permita, FilyRincon no responde por los
          daños que eso cause. Esto no te quita los derechos que la ley les da a los consumidores.
        </p>

        <h2>Cambios y ley aplicable</h2>
        <p>Si estas reglas cambian, aquí se verá la nueva fecha. Si el cambio es importante, la app lo avisará antes de que empiece a valer. Se aplican las leyes de Colombia.</p>

        <h2>Contacto</h2>
        <p>
          Escribe a <a href={`mailto:${CORREO}`}>{CORREO}</a>.
        </p>
      </main>
    </div>
  )
}
