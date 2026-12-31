import type { Metadata } from 'next'
import Link from 'next/link'
import { Cabeza } from '@/componentes/cabeza'
import { Band, Celular, Credito } from '@/componentes/mapa'

export const metadata: Metadata = {
  title: 'Navibd: el mapa en tu band',
  description: 'Navibd muestra tu ruta en vivo en la Xiaomi Smart Band 11 y vibra antes de cada giro. App para Android de FilyRincon.',
}

export default function Navibd() {
  return (
    <div className="pagina">
      <div className="letrero">
        <Cabeza />
        <div className="con-band">
          <div>
            <h1>Navibd: el mapa en tu band</h1>
            <p>Mira tu ruta y cada giro en la Xiaomi Smart Band 11, sin sacar el teléfono. Es una app para Android, hecha para Colombia.</p>
            <p className="estado">Está en pruebas: aún no está en Google Play.</p>
            <p className="acciones">
              <Link className="boton" href="/contacto?motivo=probar-navibd">
                Quiero probarla
              </Link>
            </p>
          </div>
          <Band foto="mapa" alt="La band muestra un giro a la izquierda en 450 metros, por la carrera 11A, sobre el mapa con la ruta en azul" />
        </div>
      </div>
      <main id="contenido">
        <section className="mapa">
          <div className="dentro bloques">
            <h2>Del buscador a la muñeca</h2>
            <ol className="recorrido">
              <li>
                <div className="paso">
                  <h3>Escoge por dónde ir</h3>
                  <p>
                    Busca un lugar o una dirección, o toca Gasolina, Taller u otro sitio cercano. Compara las rutas en moto, en carro o a pie: cuánto tardas, a qué hora llegas y si
                    hay peajes.
                  </p>
                </div>
                <Celular foto="comparar" alt="Tres rutas al Parque de la 93, en moto: 19 minutos por la avenida séptima, 19 por la calle 76 y 20 por la carrera 9" />
              </li>
              <li>
                <div className="paso">
                  <h3>El mapa pasa a la band</h3>
                  <p>
                    Avanza y gira contigo. Arriba dice cuál es el próximo giro, a cuántos metros queda y por qué calle. También ves tu velocidad, y el límite de la calle donde se
                    conoce.
                  </p>
                </div>
                <Celular foto="en-camino" alt="El teléfono y la band muestran el mismo giro: a la derecha en 30 metros" />
              </li>
              <li>
                <div className="paso">
                  <h3>Vibra antes de girar</h3>
                  <p>Una vez si es a la derecha y dos si es a la izquierda. Tú eliges a cuántos metros avisa.</p>
                </div>
                <Band foto="vibra" alt="La band se pone azul: gira a la derecha en 50 metros, por la calle 93A" />
              </li>
              <li>
                <div className="paso">
                  <h3>De noche se oscurece</h3>
                  <p>Los colores cambian solos para no encandilarte.</p>
                </div>
                <Band foto="noche" alt="El mapa de la band con colores oscuros, a 300 metros del giro" />
              </li>
              <li>
                <div className="paso">
                  <h3>Queda a tu gusto</h3>
                  <p>Mapa o solo flechas, más cerca o más lejos, y qué dato va abajo: lo que falta, la hora de llegada o la hora actual.</p>
                </div>
                <Celular foto="personalizar" alt="La pantalla Personalizar, con un ejemplo de la band y las opciones de mapa, distancia y vibración" />
              </li>
            </ol>
            <p className="credito">
              Pantallas generadas con el código de la app. Mapa: <Credito />
            </p>
          </div>
        </section>
        <section className="blanco">
          <div className="dentro bloques dos">
            <div>
              <h2>Qué necesitas</h2>
              <ul>
                <li>Una Xiaomi Smart Band 11. No la he probado en otros modelos.</li>
                <li>Un teléfono con Android 8 o posterior, con la band emparejada en Mi Fitness.</li>
                <li>Una cuenta de Google, y conexión a internet para entrar y calcular la ruta.</li>
                <li>La primera vez, traer la clave de la band desde Mi Fitness. Navibd te guía paso a paso.</li>
              </ul>
            </div>
            <div>
              <h2>Ten en cuenta</h2>
              <ul>
                <li>Los tiempos no cuentan el tráfico.</li>
                <li>El mapa, las rutas y los límites de velocidad pueden tener errores. Las señales de tránsito mandan.</li>
                <li>Configura la ruta con el vehículo detenido, y no uses los gestos de la band mientras manejas.</li>
              </ul>
            </div>
            <div>
              <h2>Tus datos</h2>
              <p>Entras con tu cuenta de Google. Navibd guarda tu nombre, tu correo y el número que identifica esa cuenta, solo para reconocerte. No ve tu contraseña.</p>
              <p>
                Usa tu ubicación para mover el mapa y avisarte los giros, también con el teléfono bloqueado mientras el mapa está en la band. Para dibujar el mapa, buscar lugares y
                calcular rutas, la envía a los servicios que hacen ese trabajo.
              </p>
              <p>
                No tiene publicidad ni estadísticas de uso. El detalle está en la <Link href="/navibd/privacidad">política de privacidad</Link>, y también puedes ver los{' '}
                <Link href="/navibd/terminos">términos de uso</Link> o <Link href="/navibd/borrar-cuenta">borrar tu cuenta</Link>.
              </p>
            </div>
            <div>
              <h2>Cómo está hecha</h2>
              <ul>
                <li>La app del teléfono está en Kotlin. La de la band, en JavaScript para Xiaomi Vela.</li>
                <li>El teléfono dibuja el mapa y lo manda por Bluetooth, imagen por imagen: unas dos por segundo, medidas en una Band 11.</li>
                <li>Si la conexión se corta, vuelve sola. En un viaje de 19 minutos se recuperó de 22 cortes.</li>
                <li>Las calles y las rutas salen de los datos abiertos de OpenStreetMap.</li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
