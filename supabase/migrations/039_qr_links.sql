-- ═══════════════════════════════════════════════════════════════
-- 039 — Qué página abre cada QR impreso (evipro.pe/q/<slug>)
--
-- Aplicar ANTES de desplegar: sin la tabla, los QR abren la bienvenida.
-- La 038 está reservada para los juegos (rama juegos-v1).
-- No guarda datos de pacientes ni de quien escanea. Sin borrado en el
-- panel a propósito: un QR impreso puede seguir pegado en una pared.
-- Las direcciones de emergencia (/ayuda, /pulsera, /mochila) no van aquí.
-- ═══════════════════════════════════════════════════════════════
create table if not exists public.qr_links (
  slug        text primary key check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(slug) <= 24),
  name        text not null,
  destination text not null check (destination ~ '^/[a-z0-9][a-z0-9/-]*$'),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

alter table public.qr_links enable row level security;

drop policy if exists "qr_links_admin_all" on public.qr_links;
create policy "qr_links_admin_all" on public.qr_links
  for all using (public.is_admin());

insert into public.qr_links (slug, name, destination) values
  ('puerta', 'Acrílico del consultorio', '/hola'),
  ('tarjeta', 'Tarjeta personal', '/hola'),
  ('aliado', 'Acrílico de muestra para aliados', '/hola'),
  ('tarjeta-aliado', 'Tarjeta para locales aliados', '/hola'),
  ('guia', 'Llamas y tarjetas con evipro.pe/guia', '/navidad')
on conflict (slug) do nothing;
