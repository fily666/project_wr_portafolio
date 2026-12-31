// Las mismas claves del check de supabase/instalar.sql.
export const MOTIVOS = {
  proyecto: 'Proponerte un proyecto',
  'probar-navibd': 'Quiero probar Navibd',
  'borrar-navibd': 'Borrar mi cuenta de Navibd',
  datos: 'Algo sobre mis datos',
  fallo: 'Reportar un fallo',
  otro: 'Otra cosa',
} as const

/** Lo más largo que puede ser cada campo. También están en supabase/instalar.sql. */
export const LARGO = { correo: 254, mensaje: 2000 }

export type Mensaje = { motivo: string; correo: string; mensaje: string }

export const esMotivo = (motivo: string) => Object.hasOwn(MOTIVOS, motivo)

// El largo va antes que la forma: con un correo enorme, revisar la forma trabaría el servidor.
export const esValido = ({ motivo, correo, mensaje }: Mensaje) =>
  esMotivo(motivo) && correo.length <= LARGO.correo && mensaje.length <= LARGO.mensaje && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(correo)
