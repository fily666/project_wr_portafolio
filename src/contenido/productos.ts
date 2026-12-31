import { JUEGO } from './sitio'

type Producto = { ruta: string; de: string; enlaces: string[][]; aviso?: string }

/** Los productos del portafolio, con lo legal de cada uno: es lo que va en el pie de sus páginas. */
const PRODUCTOS: Producto[] = [
  {
    ruta: '/navibd',
    de: 'Navibd',
    enlaces: [['/navibd/terminos', 'Términos de uso'], ['/navibd/privacidad', 'Política de privacidad'], ['/navibd/borrar-cuenta', 'Borrar tu cuenta']],
    aviso: 'Navibd es independiente: no la hacen ni la respaldan Xiaomi ni Google. Xiaomi, Smart Band, Mi Fitness, Google Play y Android son marcas de sus dueños.',
  },
  {
    ruta: '/salpicon-fresh',
    de: 'Salpicón Fresh',
    enlaces: [[`${JUEGO}/legal/terminos.html`, 'Términos de uso'], [`${JUEGO}/legal/privacidad.html`, 'Política de privacidad'], [`${JUEGO}/legal/derechos.html`, 'Derechos de autor'], ['/salpicon-fresh#borrar-cuenta', 'Borrar tu cuenta']],
  },
]

/** El producto al que pertenece una página, si es de alguno. */
export const productoDe = (pagina: string) => PRODUCTOS.find(({ ruta }) => pagina.startsWith(ruta))
