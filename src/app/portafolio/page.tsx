import type { Metadata } from 'next'
import Link from 'next/link'
import { Frutas } from '@/componentes/frutas'
import { Credito } from '@/componentes/mapa'
import { Titular } from '@/componentes/titular'
import { JUEGO } from '@/contenido/sitio'

export const metadata: Metadata = {
  title: 'Portafolio',
  description: 'Productos de FilyRincon: Navibd, un mapa en vivo para la band Xiaomi, y Salpicón Fresh, un juego cooperativo de frutas.',
}

export default function Portafolio() {
  return (
    <main className="formal" id="contenido">
      <Titular titulo="Portafolio">Dos productos propios, hechos de principio a fin.</Titular>
      <div className="portafolio">
      <article className="producto de-navibd" aria-labelledby="navibd">
        <div className="texto">
          <h2 id="navibd">Navibd</h2>
          <p>Lleva tu ruta a la Xiaomi Smart Band 11: el próximo giro, a cuántos metros queda y una vibración antes de girar, con el teléfono en el bolsillo.</p>
          <p>Es una app para Android que compara por dónde llegar en moto, en carro o a pie.</p>
          <p className="estado">Está en pruebas: aún no está en Google Play.</p>
          <p className="acciones"><Link className="boton" href="/navibd">Conocer Navibd</Link></p>
          <p className="credito">Mapa: <Credito /></p>
        </div>
        <div className="vista">
          <img src="/img/en-camino.webp" alt="Navibd en el teléfono: gira a la derecha en 30 metros, con la band conectada mostrando la misma ruta" width="640" height="1423" loading="lazy" />
        </div>
      </article>
      <article className="producto de-salpicon" aria-labelledby="salpicon">
        <div className="texto">
          <h2 id="salpicon">Salpicón Fresh</h2>
          <p>Un juego cooperativo de dos a cuatro personas. Cada una mueve una fruta y se gana cuando llegan juntas, cada una a su vaso.</p>
          <p>Tiene treinta niveles, es gratis y se juega en el celular o en el computador, sin descargar nada.</p>
          <p className="acciones">
            <a className="boton" href={JUEGO}>Jugar Salpicón Fresh</a>
            <Link href="/salpicon-fresh">Conocer el juego</Link>
          </p>
        </div>
        <Frutas className="vista" />
      </article>
      </div>
    </main>
  )
}
