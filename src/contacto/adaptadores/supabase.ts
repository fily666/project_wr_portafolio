import { createHash } from 'node:crypto'
import type { Guarda } from '../aplicacion/enviar-mensaje.ts'

/** Guarda el mensaje en Supabase con la función de supabase/instalar.sql. Corre en el servidor. */
export const guarda: Guarda = async ({ ip, ...mensaje }) => {
  const { SUPABASE_URL: url, SUPABASE_PUBLISHABLE_KEY: clave } = process.env
  if (!url || !clave) return 'sin-conexion'
  const origen = createHash('sha256').update('sitio' + ip).digest('hex').slice(0, 16)
  try {
    const r = await fetch(`${url.replace(/\/$/, '')}/rest/v1/rpc/sitio_escribe`, {
      method: 'POST', signal: AbortSignal.timeout(10_000),
      headers: { apikey: clave, 'Content-Type': 'application/json' }, body: JSON.stringify({ ...mensaje, origen }),
    })
    const hay = await r.json()
    if (r.ok && hay?.listo) return 'listo'
    if (hay?.error === 'datos' || hay?.error === 'espera') return hay.error
    console.error('Supabase no guardó el mensaje:', r.status, hay?.code)
  } catch (e) {
    console.error('Supabase no contestó:', e instanceof Error ? e.name : e)
  }
  return 'sin-conexion'
}
