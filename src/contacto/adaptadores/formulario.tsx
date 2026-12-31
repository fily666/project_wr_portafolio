'use client'

import Link from 'next/link'
import { useActionState, useEffect, useRef } from 'react'
import { LARGO, MOTIVOS, esMotivo } from '../dominio/mensaje'
import { escribir, type Estado } from './accion'

const FALLAS = {
  datos: 'Revisa el motivo y el correo. El mensaje puede tener hasta 2.000 letras.',
  autorizar: 'Marca la casilla para que pueda usar tu correo y responderte.',
  espera: 'Llegaron muchos mensajes seguidos. Intenta en una hora, o escribe a mi correo.',
  'sin-conexion': 'No se pudo enviar. Lo que escribiste sigue aquí: intenta otra vez, o escribe a mi correo.',
}

export function Formulario() {
  const [estado, enviar, enviando] = useActionState<Estado, FormData>(escribir, { vez: 0, motivo: '', correo: '', mensaje: '' })
  const motivo = useRef<HTMLSelectElement>(null)
  // /contacto?motivo=probar-navibd llega con el motivo ya escogido.
  useEffect(() => {
    const pide = new URLSearchParams(location.search).get('motivo') ?? ''
    if (motivo.current && esMotivo(pide)) motivo.current.value = pide
  }, [])
  if (estado.que === 'listo') return <p className="recibido" role="status">Tu mensaje llegó. Te respondo a <b>{estado.correo}</b>.</p>
  return (
    <form className="formulario" action={enviar}>
      {/* Al terminar, React vacía los campos: con la clave nueva vuelven con lo que la persona escribió. */}
      <div key={estado.vez}>
        <label htmlFor="motivo">Motivo</label>
        <select ref={motivo} id="motivo" name="motivo" defaultValue={estado.motivo} required>
          <option value="" disabled>Escoge uno</option>
          {Object.entries(MOTIVOS).map(([clave, texto]) => <option key={clave} value={clave}>{texto}</option>)}
        </select>
        <label htmlFor="correo">Tu correo</label>
        <input id="correo" name="correo" type="email" autoComplete="email" maxLength={LARGO.correo} defaultValue={estado.correo} required />
        <label htmlFor="mensaje">Mensaje</label>
        <textarea id="mensaje" name="mensaje" rows={4} maxLength={LARGO.mensaje} defaultValue={estado.mensaje} />
        <div className="trampa" aria-hidden="true"><label htmlFor="sitio-web">No llenes esto</label><input id="sitio-web" name="sitio-web" tabIndex={-1} autoComplete="off" /></div>
        <label className="casilla"><input type="checkbox" name="autorizo" required /><span>Autorizo que uses mi correo y mi mensaje para responderme, como dice la <Link href="/privacidad">política de privacidad</Link>.</span></label>
      </div>
      <p className="falla" role="alert">{estado.que && FALLAS[estado.que]}</p>
      <button className="boton" disabled={enviando}>{enviando ? 'Enviando…' : 'Enviar mensaje'}</button>
    </form>
  )
}
