'use server'

import { headers } from 'next/headers'
import { enviarMensaje } from '../aplicacion/enviar-mensaje'
import type { Mensaje } from '../dominio/mensaje'
import { guarda } from './supabase'

export type Estado = Mensaje & { que?: Awaited<ReturnType<typeof enviarMensaje>>; vez: number }

/** Recibe el formulario y se lo pasa al sitio. */
export async function escribir(antes: Estado, datos: FormData): Promise<Estado> {
  const lee = (campo: string) => String(datos.get(campo) ?? '').trim()
  const mensaje = { motivo: lee('motivo'), correo: lee('correo'), mensaje: lee('mensaje') }
  const responde = (que: Estado['que']) => ({ ...mensaje, que, vez: antes.vez + 1 })

  // Una persona no ve este campo. A un programa que lo llena se le dice que sí, y no se guarda nada.
  if (lee('sitio-web')) return responde('listo')

  const ip = (await headers()).get('x-forwarded-for')?.split(',')[0]?.trim() ?? ''
  return responde(await enviarMensaje({ mensaje, autorizo: Boolean(datos.get('autorizo')), ip }, guarda))
}
