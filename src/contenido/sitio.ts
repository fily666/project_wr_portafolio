export const JUEGO = 'https://projectgamesw2.vercel.app'
export const CORREO = 'filyrincon56@gmail.com'
/** La dirección del sitio. Vercel la pone sola, también cuando le agregues un dominio. */
export const SITIO = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL ?? 'localhost:3000'}`

/** El menú. Las cuatro primeras están en el inicio. */
export const MENU = [['/', 'Inicio'], ['/#sobre-mi', 'Sobre mí'], ['/#experiencia', 'Experiencia'], ['/#stack', 'Stack'], ['/portafolio', 'Portafolio'], ['/contacto', 'Contacto']]
