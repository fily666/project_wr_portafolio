import type { Metadata } from 'next'
import { Cabeza } from '@/componentes/cabeza'
import { Frutas } from '@/componentes/frutas'
import { CORREO, JUEGO } from '@/contenido/sitio'

export const metadata: Metadata = {
  title: 'Salpicón Fresh: el juego de las frutas',
  description: 'Salpicón Fresh es un juego cooperativo gratis de 2 a 4 personas. Cada una mueve una fruta y tienen que llegar juntas a sus vasos.',
}

export default function Salpicon() {
  return (
    <div className="pagina pagina-salpicon">
      <div className="letrero">
        <Cabeza />
        <div className="con-frutas">
          <div>
            <h1>Salpicón Fresh</h1>
            <p>Un juego de plataformas y acertijos para dos, tres o cuatro personas. Cada una mueve una fruta, y se gana en equipo o no se gana.</p>
            <p className="acciones">
              <a className="boton" href={JUEGO}>
                Jugar gratis
              </a>
            </p>
            <p>En el celular o en el computador, sin descargar nada. Si guardas la página en la pantalla de inicio, abre como una app.</p>
          </div>
          <Frutas className="fila-frutas" />
        </div>
      </div>
      <main id="contenido">
        <div className="dentro bloques">
          <section>
            <h2>Cómo se juega</h2>
            <p>
              Limón camina por el jugo de limón y Mora por el de mora. Si pisan el de la otra se arruinan, y el jabón las arruina a todas. En el camino hay palancas, puertas y
              cuartos con acertijo. Si una cae, se repite esa parte.
            </p>
            <p>Son treinta niveles que se van haciendo más largos, más angostos y más rápidos.</p>
            <div className="escenas">
              <img
                src="/img/salpicon-cuidado.webp"
                alt="Mora y Limón en el puesto de jugos, con un charco de limón entre las dos. Dice: Mora, por ahí no"
                width="540"
                height="960"
                loading="lazy"
              />
              <img
                src="/img/salpicon-niveles.webp"
                alt="Mora y Limón cruzan juntas La fábrica, el nivel 13. Dice: 30 niveles, del puesto de jugos a la luna"
                width="540"
                height="960"
                loading="lazy"
              />
              <img
                src="/img/salpicon-personas.webp"
                alt="Las cuatro frutas en el mismo nivel, sobre un piso de espuma. Dice: de 2 a 4 personas"
                width="540"
                height="960"
                loading="lazy"
              />
              <img
                src="/img/salpicon-carrera.webp"
                alt="Dos parejas corren la misma pista, cada una en su mitad. Dice: pareja contra pareja"
                width="540"
                height="960"
                loading="lazy"
              />
            </div>
          </section>
          <section>
            <h2>Con quién jugar</h2>
            <dl className="modos parejas">
              <dt>Con amigos</dt>
              <dd>De 2 a 4, cada quien en su dispositivo, con un código de cuatro letras o una invitación.</dd>
              <dt>Juego al azar</dt>
              <dd>
                Con gente que también esté buscando. Si no aparece nadie a tiempo, el juego completa la partida con{' '}
                <a href={`${JUEGO}/legal/terminos.html#bots`}>jugadores automáticos, o bots</a>, y en la partida no se señala cuáles son.
              </dd>
              <dt>Carrera</dt>
              <dd>Pareja contra pareja en ocho pistas. Cada cinco calcomanías le lanzan espuma a la pantalla de la otra.</dd>
              <dt>En este dispositivo</dt>
              <dd>Las dos frutas en un celular, o hasta cuatro personas en un teclado. Después de abrirlo una vez, funciona sin internet.</dd>
            </dl>
          </section>
        </div>
        <div className="blanco">
          <div className="dentro bloques dos">
            <section>
              <h2>Para mamás, papás y acudientes</h2>
              <ul>
                <li>No pide correo, teléfono ni edad. Se juega con un nombre inventado, o sin cuenta.</li>
                <li>No tiene publicidad, y las monedas no se compran con dinero.</li>
                <li>Solo se charla con amigos aceptados, y a cualquiera se le puede bloquear.</li>
                <li>
                  La cuenta de un menor de 18 años la autoriza su acudiente. Lee antes la <a href={`${JUEGO}/legal/privacidad.html`}>política de privacidad</a> y los{' '}
                  <a href={`${JUEGO}/legal/terminos.html`}>términos</a>.
                </li>
              </ul>
            </section>
            <section>
              <h2>Cómo está hecho</h2>
              <ul>
                <li>
                  Un programa ya jugó los treinta niveles y las ocho pistas. Cada cambio repite esas partidas: si un nivel quedó imposible, las pruebas dicen cuál y en qué parte.
                </li>
                <li>En línea, los dispositivos se conectan directo entre ellos, como en una videollamada.</li>
                <li>Los sonidos no son grabaciones: el juego los produce mientras juegas.</li>
              </ul>
            </section>
            <section id="borrar-cuenta">
              <h2>Borrar tu cuenta de Salpicón Fresh</h2>
              <p>No hace falta instalar nada:</p>
              <ol>
                <li>
                  <a href={JUEGO}>Abre el juego en el navegador</a> y entra con tu ID y tu clave.
                </li>
                <li>
                  Toca <b>Perfil</b> y baja hasta <b>Borrar cuenta</b>.
                </li>
                <li>Escribe tu clave y confirma. Se borra de inmediato y no se puede deshacer.</li>
              </ol>
              <p>
                Si no recuerdas la clave, o eres el acudiente de un menor, <a href={`mailto:${CORREO}?subject=Borrar%20una%20cuenta%20de%20Salpic%C3%B3n%20Fresh`}>escríbeme</a> con el ID
                de la cuenta, y nunca con la clave. Respondo en máximo 15 días hábiles.
              </p>
              <p>
                Se eliminan el perfil, el avance, los amigos y las charlas. Lo que se guarda un tiempo está en la{' '}
                <a href={`${JUEGO}/legal/privacidad.html`}>política de privacidad</a>.
              </p>
            </section>
            <section>
              <h2>De quién es</h2>
              <p>
                El código, los personajes, los niveles, los sonidos y el nombre son de FilyRincon. Qué necesita permiso y qué piezas son de otros autores está en{' '}
                <a href={`${JUEGO}/legal/derechos.html`}>Derechos de autor</a>.
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}
