import Link from 'next/link'
import { Cabeza } from '@/componentes/cabeza'
import { Detalles } from '@/componentes/detalles'
import { AREAS, HAGO, STACK } from '@/contenido/perfil'

export default function Inicio() {
  return (
    <main className="formal" id="contenido">
      <div className="presenta inicio">
        <Cabeza />
        <h1>FilyRincon</h1>
        <div>
          <p className="lema">Desarrollo de software y analítica de datos para justicia, seguros, elecciones, educación y finanzas.</p>
          <p>Construyo aplicaciones web, tableros y apps móviles desde Bogotá, Colombia.</p>
          <p className="acciones"><Link className="boton" href="/portafolio">Ver portafolio</Link></p>
        </div>
      </div>

      <section className="parte" id="sobre-mi" aria-labelledby="titulo-sobre-mi">
        <h2 id="titulo-sobre-mi">Sobre mí</h2>
        <div className="texto">
          <p>Desarrollo software de principio a fin: entiendo la necesidad, diseño la solución, escribo el código, hago las pruebas y lo publico.</p>
          <p>En mi trabajo construyo tableros y reportes que reúnen datos de varias fuentes para apoyar decisiones. Por mi cuenta creo productos propios, como <Link href="/navibd">Navibd</Link> y <Link href="/salpicon-fresh">Salpicón Fresh</Link>.</p>
          <p>Pido solo los datos necesarios, pruebo antes de entregar y explico las cosas con claridad.</p>
          <div className="grupo">
            <h3>Lo que hago</h3>
            <Detalles de={HAGO} tarjetas />
          </div>
        </div>
      </section>

      <section className="parte bruma" id="experiencia" aria-labelledby="titulo-experiencia">
        <h2 id="titulo-experiencia">Experiencia</h2>
        <div>
          {AREAS.map(({ donde, areas }) => (
            <div className="grupo" key={donde}>
              <h3>{donde}</h3>
              <Detalles de={areas} />
            </div>
          ))}
        </div>
      </section>

      <section className="parte" id="stack" aria-labelledby="titulo-stack">
        <div>
          <h2 id="titulo-stack">Stack</h2>
          <p>En negrita, lo que más uso.</p>
        </div>
        <dl className="stack">
          {STACK.map(({ grupo, mas, otras }) => (
            <div key={grupo}>
              <dt>{grupo}</dt>
              <dd>
                <ul>
                  {mas.map(cual => <li key={cual}><b>{cual}</b></li>)}
                  {otras.map(cual => <li key={cual}>{cual}</li>)}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  )
}
