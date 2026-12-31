# Sitio de FilyRincon

El portafolio y lo que hay que publicar de Navibd y Salpicón Fresh. Está en Next.js, se publica en Vercel y guarda los mensajes del formulario en Supabase. El porqué de cada decisión está en [el plan](documentos/planes/2026-12-30-sitio.md).

| Página | Para qué sirve |
|---|---|
| `/` | Quién eres, sobre mí, experiencia y stack |
| `/portafolio` | Navibd y Salpicón Fresh |
| `/contacto` | El único formulario. `/contacto?motivo=probar-navibd` llega con el motivo escogido |
| `/navibd` | Página de inicio de la app, para la verificación de marca de Google |
| `/navibd/privacidad` | Play Console → Contenido de la app → **Política de privacidad**, y la pantalla de acceso de Google |
| `/navibd/terminos` | La pantalla de acceso de Google |
| `/navibd/borrar-cuenta` | Play Console → Seguridad de los datos → **enlace para borrar la cuenta** |
| `/salpicon-fresh` | Presentación del juego. Sus páginas legales están en el sitio del juego, y aquí se enlazan |
| `/terminos`, `/privacidad` | Los de este sitio |

## Cómo está organizado

```
src/
  app/            Las páginas. Cada carpeta es una dirección del sitio
  componentes/    Piezas que se repiten: menú, pie, títulos, fotos
  contenido/      Lo que dice el sitio: perfil, menú, productos y la política de Navibd
  contacto/       El formulario, en arquitectura hexagonal
    dominio/        Qué es un mensaje válido
    aplicacion/     Enviar un mensaje, y el puerto `Guarda`: lo que se le pide a quien lo guarde
    adaptadores/    Lo de afuera: el formulario, la acción de Next y Supabase
public/           Imágenes y licencias de las letras
supabase/         La base de datos
pruebas/          Lo que revisa `npm test`
herramientas/     Trae la política de Navibd
documentos/       El plan
```

**La regla de `contacto/`:** las dependencias van hacia adentro. `adaptadores` usa `aplicacion`, y `aplicacion` usa `dominio`, nunca al revés. Para guardar los mensajes en otra parte, haz otro adaptador que cumpla `Guarda` y cámbialo en `accion.ts`.

Lo demás son páginas con texto y no lleva capas. Si otra parte llega a tener reglas propias, dale su carpeta como a `contacto/`.

## Probar en el computador

```bash
npm install
npm run dev     # http://localhost:3000
npm test        # compila y revisa todo
```

Sin Supabase todo funciona, menos enviar el formulario: dice que no se pudo y muestra el correo.

## Publicar

**1. Supabase.** Sirve el mismo proyecto de Salpicón Fresh y Navibd: esto usa su propio esquema, `0_sitio`. En **SQL Editor** pega todo [supabase/instalar.sql](supabase/instalar.sql) y toca **Run**. Al final debe decir «Listo». No agregues `0_sitio` a los **Exposed schemas**.

**2. Vercel.** Desde esta carpeta, una sola vez:

```bash
npx vercel login
npx vercel link
npx vercel env add SUPABASE_URL production
npx vercel env add SUPABASE_PUBLISHABLE_KEY production
```

Son los mismos dos datos del `.env` de Salpicón Fresh. Usa la clave `sb_publishable_`, nunca la `sb_secret_`. Si falta alguno, no se publica.

```bash
npm test && npx vercel --prod
```

**3. Prueba** el formulario ya publicado y mira que el mensaje llegue.

## Después de publicar

1. Pon las direcciones en Play Console, según la tabla de arriba.
2. En Google Cloud, en **Branding**, pon la página de inicio, la política y los términos de Navibd. **Para verificar la marca, Google pide un dominio propio** comprobado en Search Console. No es seguro que acepte uno `.vercel.app`.
3. Salpicón Fresh no necesita nada de aquí: sus páginas legales y la de borrar la cuenta ya están publicadas en el sitio del juego.

## Los mensajes

**No llega ningún aviso cuando alguien escribe.** Están en Supabase, en **Table Editor → esquema `0_sitio` → `mensajes`**. Míralos cada semana: la ley da 10 días hábiles para una consulta y 15 para un reclamo. A los 90 días se borran.

**Si alguien pide borrar su cuenta de Navibd** en el formulario, escríbele primero a ese correo y espera su respuesta: cualquiera puede poner el correo de otra persona. Si lo pidió desde su propio correo, no hace falta. Después, en el SQL Editor, cambia el correo y corre esto. También cierra sus sesiones:

```sql
delete from navibd.cuentas where lower(correo) = lower('persona@ejemplo.com') returning correo;
```

## Cuando algo cambie

| Si cambia | Haz esto |
|---|---|
| La política de Navibd | Edítala en `Navibd/legal/` y corre `npm run politica`. `npm test` avisa si quedaron distintas |
| La fecha en que se publica | La política y los términos de Navibd, y los de este sitio, dicen «30 de diciembre de 2026». Pon el día en que lo subas |
| Hay un anuncio nuevo de Salpicón Fresh | El de ahora dice el nombre anterior y por eso no está. Ponlo en `public/img/` y muéstralo en `src/app/salpicon-fresh/page.tsx` |
| Quieres otra página en el menú | Crea su carpeta en `src/app/` y agrégala a `MENU` en `src/contenido/sitio.ts`, a `src/app/sitemap.ts` y a la prueba |
| Agregas un producto | Dale su página y agrégalo a `PRODUCTOS` en `src/contenido/productos.ts`: de ahí salen el menú y el pie |
| Trabajas en un área nueva | Agrégala a `AREAS` en `src/contenido/perfil.ts`, sin nombrar al cliente |
| Empiezas a usar una tecnología o dejas otra | Cambia la lista `STACK` de `src/contenido/perfil.ts` |
| Navibd sale en Google Play | Quita «aún no está en Google Play» de `/portafolio` y de `/navibd`, y su prueba en `pruebas/sitio.test.js` |
| Navibd empieza a cobrar o a mostrar anuncios | La política, los términos y `/navibd` dicen que es gratis y sin publicidad |

Las fotos de la app salen de `Navibd/tienda/pantallas/`, y las del juego, de sus videos. El crédito del mapa es obligatorio.
