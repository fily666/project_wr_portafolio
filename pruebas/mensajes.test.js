// Corre supabase/instalar.sql en un Postgres de verdad, dentro de la prueba, y lo llama como lo hace el sitio: con el rol `anon` y nada más.
import { after, before, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';
import { guarda } from '../src/contacto/adaptadores/supabase.ts';
import { MOTIVOS } from '../src/contacto/dominio/mensaje.ts';

const SQL = readFileSync(new URL('../supabase/instalar.sql', import.meta.url), 'utf8');
let db;
const comoAnon = haz => db.transaction(async t => { await t.exec('set local role anon'); return haz(t); });
const escribe = ({ motivo = 'otro', correo = 'ana@ejemplo.com', mensaje = 'Hola', origen = 'a' } = {}) => comoAnon(async t =>
  (await t.query('select public.sitio_escribe($1, $2, $3, $4) as r', [motivo, correo, mensaje, origen])).rows[0].r);
const todos = async () => (await db.query('select * from "0_sitio".mensajes order by id')).rows;

before(async () => {
  db = await PGlite.create();
  await db.exec('create role anon; grant usage on schema public to anon;');
  await db.exec(SQL);
  await db.exec(SQL); // repetirlo no daña nada
});
beforeEach(() => db.exec('truncate "0_sitio".mensajes'));
after(() => db.close());

test('guarda un mensaje con cada motivo del formulario', async () => {
  let i = 0;
  for (const motivo of Object.keys(MOTIVOS)) assert.deepEqual(await escribe({ motivo, correo: ' ana@ejemplo.com ', origen: `o${i++}` }), { listo: true });
  assert.deepEqual((await todos()).map(m => m.motivo), Object.keys(MOTIVOS));
  assert.equal((await todos())[0].correo, 'ana@ejemplo.com');
});

test('desde internet no se puede leer, cambiar ni borrar', async () => {
  await escribe();
  for (const sql of ['select * from "0_sitio".mensajes', 'delete from "0_sitio".mensajes', `insert into "0_sitio".mensajes (motivo, correo, mensaje) values ('otro', 'a@b.co', '')`])
    await assert.rejects(comoAnon(t => t.query(sql)), /permission denied/);
});

test('rechaza lo que no es un mensaje', async () => {
  for (const malo of [{ correo: 'sin-arroba' }, { correo: null }, { correo: `${'a'.repeat(260)}@b.co` }, { motivo: 'inventado' }, { mensaje: 'x'.repeat(2001) }])
    assert.deepEqual(await escribe(malo), { error: 'datos' });
  assert.equal((await todos()).length, 0);
});

test('frena a quien manda muchos, sin frenar a los demás', async () => {
  for (let i = 0; i < 5; i++) assert.deepEqual(await escribe(), { listo: true });
  assert.deepEqual(await escribe(), { error: 'espera' });
  assert.deepEqual(await escribe({ origen: 'b' }), { listo: true });
});

test('hay un tope general aunque cada mensaje diga venir de otra parte', async () => {
  for (let i = 0; i < 60; i++) await escribe({ origen: `o${i}` });
  assert.deepEqual(await escribe({ origen: 'nuevo' }), { error: 'espera' });
});

test('borra la huella a la hora y el mensaje a los 90 días', async () => {
  await escribe({ mensaje: 'viejo' }); await escribe({ mensaje: 'de ayer', origen: 'b' });
  await db.exec(`update "0_sitio".mensajes set creado = now() - case mensaje when 'viejo' then interval '91 days' else interval '1 day' end`);
  await escribe({ mensaje: 'nuevo', origen: 'c' });
  assert.deepEqual((await todos()).map(m => [m.mensaje, m.origen]), [['de ayer', null], ['nuevo', 'c']]);
});

test('el servidor le habla a Supabase como debe, y no le manda la dirección IP', async () => {
  let llego, responde = [200, { listo: true }];
  const supabase = createServer((q, s) => { let t = ''; q.on('data', d => t += d).on('end', () => {
    llego = { ruta: q.url, clave: q.headers.apikey, datos: JSON.parse(t) }; s.writeHead(responde[0], { 'Content-Type': 'application/json' }).end(JSON.stringify(responde[1]));
  }); });
  await new Promise(listo => supabase.listen(0, '127.0.0.1', listo));
  const campos = { motivo: 'otro', correo: 'ana@ejemplo.com', mensaje: 'Hola', ip: '190.1.2.3' };
  const calla = console.error; console.error = () => {};
  try {
    delete process.env.SUPABASE_URL;
    assert.equal(await guarda(campos), 'sin-conexion');
    Object.assign(process.env, { SUPABASE_URL: `http://127.0.0.1:${supabase.address().port}/`, SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_prueba' });
    assert.equal(await guarda(campos), 'listo');
    assert.equal(llego.ruta, '/rest/v1/rpc/sitio_escribe'); assert.equal(llego.clave, 'sb_publishable_prueba');
    assert.match(llego.datos.origen, /^[0-9a-f]{16}$/); assert.doesNotMatch(JSON.stringify(llego.datos), /190\.1/);
    // Los nombres que se mandan son los de la función: PostgREST los busca así.
    assert.deepEqual(await comoAnon(async t => (await t.query('select public.sitio_escribe(motivo => $1, correo => $2, mensaje => $3, origen => $4) as r',
      ['motivo', 'correo', 'mensaje', 'origen'].map(k => llego.datos[k]))).rows[0].r), { listo: true });
    responde = [200, { error: 'espera' }]; assert.equal(await guarda(campos), 'espera');
    responde = [404, { code: 'PGRST202' }]; assert.equal(await guarda(campos), 'sin-conexion');
  } finally { console.error = calla; supabase.close(); }
});
