-- Los mensajes del formulario del sitio. Pega TODO este archivo en el SQL Editor de Supabase y toca Run. Repetirlo no borra nada vigente.
-- El proyecto se puede compartir con otras apps: todo queda en el esquema `0_sitio`. Por fuera solo está sitio_escribe, la única puerta.
-- No agregues `0_sitio` a los Exposed schemas: así nadie puede leer los mensajes desde internet.
-- El nombre empieza por un número: en SQL va siempre entre comillas dobles, "0_sitio".
create schema if not exists "0_sitio";

create table if not exists "0_sitio".mensajes (
  id      bigint generated always as identity primary key,
  motivo  text not null check (motivo in ('proyecto', 'probar-navibd', 'borrar-navibd', 'datos', 'fallo', 'otro')),
  correo  text not null check (length(correo) <= 254 and correo ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  mensaje text not null check (length(mensaje) <= 2000),
  origen  text,                                -- huella de la conexión, para frenar abusos. Se borra a la hora
  creado  timestamptz not null default now()   -- también es la prueba de cuándo autorizó: sin aceptar no se envía
);
create index if not exists mensajes_creado on "0_sitio".mensajes (creado);

alter table "0_sitio".mensajes enable row level security;
revoke all on schema "0_sitio" from public;
revoke all on "0_sitio".mensajes from public;

/** Guarda un mensaje. Responde {"listo": true} o {"error": "datos" | "espera"}. */
create or replace function public.sitio_escribe(motivo text, correo text, mensaje text, origen text) returns jsonb
language plpgsql security definer set search_path = '' as $$
begin
  delete from "0_sitio".mensajes m where m.creado < now() - interval '90 days';
  update "0_sitio".mensajes m set origen = null where m.origen is not null and m.creado < now() - interval '1 hour';
  -- El tope general protege la base si alguien llama esta función sin pasar por el sitio, con un origen inventado.
  if (select count(*) >= 5 from "0_sitio".mensajes m where m.origen = left(sitio_escribe.origen, 64))
    or (select count(*) >= 60 from "0_sitio".mensajes m where m.creado > now() - interval '1 hour')
    then return jsonb_build_object('error', 'espera'); end if;
  insert into "0_sitio".mensajes (motivo, correo, mensaje, origen)
    values (sitio_escribe.motivo, trim(sitio_escribe.correo), trim(coalesce(sitio_escribe.mensaje, '')), left(sitio_escribe.origen, 64));
  return jsonb_build_object('listo', true);
exception when check_violation or not_null_violation then
  return jsonb_build_object('error', 'datos');
end $$;

revoke all on function public.sitio_escribe(text, text, text, text) from public;
grant execute on function public.sitio_escribe(text, text, text, text) to anon;
notify pgrst, 'reload schema';

select 'Listo: el formulario del sitio ya puede guardar mensajes.' as resultado;
