// Copia el texto de la política de Navibd, que se edita en su proyecto, a src/contenido/. `npm test` avisa si quedaron distintas.
import { readFileSync, writeFileSync } from 'node:fs';

export const ORIGEN = new URL('../../Navibd/legal/politica-de-privacidad.html', import.meta.url);
export const COPIA = new URL('../src/contenido/politica-de-navibd.html', import.meta.url);
export const original = () => readFileSync(ORIGEN, 'utf8').match(/<main>([\s\S]*)<\/main>/)[1].trim() + '\n';

if (import.meta.main) {
  writeFileSync(COPIA, original());
  console.log('Listo: la política del sitio es la misma de Navibd.');
}
