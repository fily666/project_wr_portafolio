import type { MetadataRoute } from 'next'
import { SITIO } from '@/contenido/sitio'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/portafolio', '/contacto', '/terminos', '/navibd', '/navibd/privacidad', '/navibd/terminos', '/navibd/borrar-cuenta', '/salpicon-fresh', '/privacidad'].map(ruta => ({ url: SITIO + ruta }))
}
