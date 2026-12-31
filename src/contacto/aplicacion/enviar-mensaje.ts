import { esValido, type Mensaje } from '../dominio/mensaje.ts'

/** Lo que puede pasar al guardar un mensaje. */
export type Respuesta = 'listo' | 'datos' | 'espera' | 'sin-conexion'

/** El puerto: lo que el sitio necesita de quien guarde los mensajes, sea Supabase u otro. */
export type Guarda = (mensaje: Mensaje & { ip: string }) => Promise<Respuesta>

/** Revisa el mensaje y lo guarda. Sin autorización no se guarda nada: lo exige la Ley 1581. */
export async function enviarMensaje(pedido: { mensaje: Mensaje; autorizo: boolean; ip: string }, guarda: Guarda): Promise<Respuesta | 'autorizar'> {
  if (!esValido(pedido.mensaje)) return 'datos'
  if (!pedido.autorizo) return 'autorizar'
  return guarda({ ...pedido.mensaje, ip: pedido.ip })
}
