// Las reglas del formulario, sin Next ni Supabase: en lugar de guardar, anota lo que le llega.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { enviarMensaje } from '../src/contacto/aplicacion/enviar-mensaje.ts';

const envia = async (cambios = {}, autorizo = true, contesta = 'listo') => {
  const guardados = [], mensaje = { motivo: 'otro', correo: 'ana@ejemplo.com', mensaje: 'Hola', ...cambios };
  const que = await enviarMensaje({ mensaje, autorizo, ip: '190.1.2.3' }, async m => { guardados.push(m); return contesta; });
  return { que, guardados };
};

test('un mensaje bueno se guarda tal como llegó', async () => {
  assert.deepEqual(await envia(), { que: 'listo', guardados: [{ motivo: 'otro', correo: 'ana@ejemplo.com', mensaje: 'Hola', ip: '190.1.2.3' }] });
});

test('sin autorización no se guarda nada', async () => {
  assert.deepEqual(await envia({}, false), { que: 'autorizar', guardados: [] });
});

test('lo que está mal escrito no llega a guardarse', async () => {
  for (const malo of [{ motivo: '' }, { motivo: 'inventado' }, { motivo: 'toString' }, { correo: 'sin-arroba' }, { correo: `${'a'.repeat(260)}@b.co` }, { mensaje: 'x'.repeat(2001) }])
    assert.deepEqual(await envia(malo), { que: 'datos', guardados: [] });
});

test('un correo enorme se rechaza sin trabar el servidor', async () => {
  const empieza = performance.now();
  assert.equal((await envia({ correo: `a@${'.'.repeat(60_000)}@` })).que, 'datos');
  assert.ok(performance.now() - empieza < 500, 'el largo se revisa antes que la forma');
});

test('si no se pudo guardar, la persona se entera', async () => {
  for (const falla of ['espera', 'sin-conexion']) assert.equal((await envia({}, true, falla)).que, falla);
});
