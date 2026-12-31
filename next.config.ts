import type { NextConfig } from 'next'

const { VERCEL, NODE_ENV, SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY: clave } = process.env

// Publicar sin esto dejaría el formulario dañado sin que nadie se dé cuenta.
if (VERCEL && !(SUPABASE_URL && clave)) throw new Error('Faltan SUPABASE_URL y SUPABASE_PUBLISHABLE_KEY en Environment Variables de Vercel.')
if (clave?.startsWith('sb_secret_')) throw new Error('SUPABASE_PUBLISHABLE_KEY tiene la clave secreta. Usa la que empieza por sb_publishable_.')

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${NODE_ENV === 'development' ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ')

const config: NextConfig = {
  poweredByHeader: false,
  headers: async () => [{
    source: '/(.*)',
    headers: [
      { key: 'Content-Security-Policy', value: csp },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), browsing-topics=()' },
    ],
  }],
}

export default config
