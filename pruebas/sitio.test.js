import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { COPIA, ORIGEN, original } from '../herramientas/politica.js';

// Revisa las páginas ya compiladas: corre antes `next build`, como hace `npm test`.
const lee = ruta => readFileSync(new URL(ruta, import.meta.url), 'utf8');
const APP = new URL('../.next/server/app/', import.meta.url);
const paginas = Object.fromEntries(readdirSync(APP, { recursive: true }).filter(f => f.endsWith('.html') && !f.startsWith('_global-error'))
  .map(f => ['/' + f.replace(/(index)?\.html$/, ''), lee(`../.next/server/app/${f}`).replace(/<script[\s\S]*?<\/script>/g, '')]));
const atributos = (html, nombre) => [...html.matchAll(new RegExp(`\\s${nombre}="([^"]*)"`, 'g'))].map(m => m[1]);
const cadaPagina = (nombre, revisa) => test(nombre, () => { for (const [ruta, html] of Object.entries(paginas)) revisa(html, ruta); });

const MENU = ['/', '/#sobre-mi', '/#experiencia', '/#stack', '/portafolio', '/contacto'];

test('están todas las páginas que hay que publicar', () => {
  for (const ruta of ['/', '/portafolio', '/contacto', '/terminos', '/_not-found', '/navibd', '/navibd/privacidad', '/navibd/terminos', '/navibd/borrar-cuenta', '/salpicon-fresh', '/privacidad'])
    assert.ok(paginas[ruta], `falta ${ruta}`);
});

cadaPagina('ningún enlace interno ni archivo está roto', (html, ruta) => {
  for (const enlace of [...atributos(html, 'href'), ...atributos(html, 'src'), ...atributos(html, 'poster')]) {
    if (/^(https?:|mailto:|tel:|\/_next\/)/.test(enlace)) continue;
    const [camino, ancla] = enlace.split(/[?#]/).length > 1 && enlace.includes('#') ? enlace.split('#') : [enlace.split('?')[0]], destino = camino || ruta;
    const archivo = ['../public', '../src/app'].some(d => existsSync(new URL(d + destino, import.meta.url)));
    assert.ok(paginas[destino] || archivo, `${ruta} enlaza a ${enlace}, que no existe`);
    if (ancla) assert.ok(atributos(paginas[destino], 'id').includes(ancla), `${ruta}: no hay #${ancla} en ${destino}`);
  }
});

cadaPagina('cada página dice qué es', (html, ruta) => {
  assert.match(html, /<html lang="es-CO"/, ruta);
  assert.match(html, /<title>[^<]{8,}<\/title>/, ruta);
  assert.match(html, /<meta name="description" content="[^"]{30,}"/, ruta);
  assert.equal(html.match(/<h1[\s>]/g)?.length, 1, `${ruta} debe tener un solo h1`);
});

cadaPagina('las imágenes se describen y no mueven la página al cargar', (html, ruta) => {
  for (const [img] of html.matchAll(/<img\s[^>]*>/g))
    for (const pide of [/\salt="/, /\swidth="\d+"/, /\sheight="\d+"/]) assert.match(img, pide, `${ruta}: ${img}`);
});

cadaPagina('donde se ve el mapa está su crédito', (html, ruta) => {
  if (/img\/(band-|en-camino|comparar|personalizar)/.test(html)) {
    assert.match(html, /© OpenMapTiles/, ruta);
    assert.match(html, /https:\/\/www\.openstreetmap\.org\/copyright/, ruta);
  }
});

test('Salpicón Fresh avisa de los bots cada vez que ofrece jugar al azar', () => {
  for (const [ruta, html] of Object.entries(paginas)) if (/al azar/.test(html)) assert.match(html, /\bbots\b/, ruta);
  assert.match(paginas['/salpicon-fresh'], /terminos\.html#bots/);
});

test('el juego siempre se llama Salpicón Fresh', () => {
  for (const [ruta, html] of Object.entries(paginas)) assert.doesNotMatch(decodeURIComponent(html.replace(/%(?![0-9A-F]{2})/gi, '%25')), /Salpicón(?! Fresh)|Limón y Mora/, ruta);
});

test('Navibd no se ofrece como si ya estuviera en la tienda', () => {
  for (const ruta of ['/portafolio', '/navibd']) assert.match(paginas[ruta], /[Aa]ún no está en Google Play/, ruta);
  for (const [ruta, html] of Object.entries(paginas)) assert.doesNotMatch(html, /play\.google\.com\/store/, ruta);
});

test('borrar la cuenta de Navibd cumple lo que pide Google Play', () => {
  const html = paginas['/navibd/borrar-cuenta'];
  for (const pide of [/<h1>[^<]*Navibd/, /FilyRincon/, /href="mailto:filyrincon56@gmail\.com\?subject=/, /sin instalar/, /Qué se borra/, /Qué no se borra/, /días hábiles/])
    assert.match(html, pide);
  assert.ok(html.indexOf('?subject=') < html.indexOf('Qué se borra'), 'cómo pedirlo va primero');
});

test('la política del sitio es la misma que muestra la app', { skip: !existsSync(ORIGEN) && 'no está la carpeta de Navibd' }, () => {
  assert.equal(readFileSync(COPIA, 'utf8'), original(), 'corre npm run politica');
  assert.doesNotMatch(original(), /\[[A-ZÁÉÍÓÚ]/, 'faltan datos por llenar');
});

// Lo que Google Play y la ley piden tener a mano, en el pie de cada quien.
const LEGAL = {
  sitio: ['/terminos', '/privacidad'],
  navibd: ['/navibd/terminos', '/navibd/privacidad', '/navibd/borrar-cuenta'],
  salpicon: ['terminos', 'privacidad', 'derechos'].map(cual => `https://projectgamesw2.vercel.app/legal/${cual}.html`).concat('/salpicon-fresh#borrar-cuenta'),
};
cadaPagina('el pie lleva solo a lo legal de lo que se está viendo', (html, ruta) => {
  const pie = html.slice(html.indexOf('<footer')), dueño = ruta.startsWith('/navibd') ? 'navibd' : ruta === '/salpicon-fresh' ? 'salpicon' : 'sitio';
  assert.deepEqual(atributos(pie, 'href'), LEGAL[dueño], ruta);
});

test('el contacto está una sola vez', () => {
  for (const [ruta, html] of Object.entries(paginas)) assert.equal(/<form/.test(html), ruta === '/contacto', ruta);
  for (const ruta of ['/', '/portafolio', '/contacto', '/navibd', '/salpicon-fresh']) assert.equal(atributos(paginas[ruta], 'href').filter(h => h === '/contacto').length, 1, ruta);
  assert.match(paginas['/contacto'], /href="mailto:filyrincon56@gmail\.com"/);
  assert.match(paginas['/contacto'], /<input[^>]*type="checkbox"[^>]*required|<input[^>]*required[^>]*type="checkbox"/, 'pide permiso antes de guardar datos');
});

test('el menú está completo y dice qué página está abierta', () => {
  for (const [ruta, html] of Object.entries(paginas)) {
    const menu = html.match(/<nav[\s\S]*?<\/nav>/)[0], abierta = [...menu.matchAll(/<a[^>]*aria-current="[^>]*>/g)].map(([a]) => a.match(/href="([^"]*)"/)[1]);
    assert.deepEqual(atributos(menu, 'href'), MENU, ruta);
    assert.deepEqual(abierta, MENU.includes(ruta) ? [ruta] : /^\/(navibd|salpicon-fresh)/.test(ruta) ? ['/portafolio'] : [], ruta);
  }
});

test('el inicio presenta a la persona: sobre mí, experiencia y stack', () => {
  const orden = ['<h1>FilyRincon</h1>', 'id="sobre-mi"', 'id="experiencia"', 'id="stack"', '<footer'].map(p => paginas['/'].indexOf(p));
  assert.ok(orden.every((donde, i) => donde > (orden[i - 1] ?? 0)), `orden: ${orden}`);
});
