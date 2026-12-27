import type { Metadata } from 'next'

// Destino final verificado: evipro.pe redirige a www.evipro.pe en producción.
export const SITE_URL = 'https://www.evipro.pe'
export const CONSULTA_PATH = '/consulta-cannabis-medicinal'

/** Páginas con dirección propia en inglés (/en/…), para que Google lea las dos
 *  versiones. El resto cambia de idioma en la misma dirección, como antes. */
export const EN_PATHS = [CONSULTA_PATH, '/altura', '/dudas-del-viajero', '/ia-en-salud']
export const enPath = (path: string) => `/en${path}`
/** En inglés, los enlaces a una página con dirección /en/… van a esa dirección. */
export function rutaEnIdioma(href: string, locale: string) {
  const [ruta, resto] = href.split(/(?=[#?])/, 2)
  return locale === 'en' && EN_PATHS.includes(ruta) ? enPath(ruta) + (resto ?? '') : href
}
/** Lo pone proxy.ts al servir una dirección /en/…: manda sobre la cookie de idioma. */
export const URL_LOCALE_HEADER = 'x-evipro-url-locale'

/** Imagen al compartir en WhatsApp, Facebook y otras redes (1200 × 630). */
export const OG_IMAGE = {
  url: '/images/og-evipro.png', width: 1200, height: 630,
  alt: 'EVIPro · Consulta de cannabis medicinal en Cusco y online · Dr. Carlos Jara, CMP 82817',
}

/** Ficha «EVIPro · Medicina Integral» en Google Maps (comprobada el 2026-12-21). */
export const GOOGLE_MAPS_URL = 'https://www.google.com/maps?cid=9799105249851497043'

/** Cada página pública declara su URL: no heredar la canonical de la portada. */
export function publicMetadata(path: string, title: string, description: string): Metadata {
  const url = new URL(path, SITE_URL).toString()
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: 'EVIPro', locale: 'es_PE', type: 'website', images: [OG_IMAGE] },
    twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGE.url] },
  }
}

// Se permite rastrear estas páginas para que se lea X-Robots-Tag. La
// autenticación sigue protegiendo datos: noindex no es un control de acceso.
export const NOINDEX_ROUTES = [
  '/admin/:path*', '/miembros/:path*', '/checkout/:path*',
  '/medicos/:slug/reservas/:path*', '/medicos/:slug/agendar/:path*',
  '/login', '/registro', '/recuperar-contrasena', '/actualizar-contrasena',
  '/styleguide', '/consejeria/pago-ok', '/consejeria/pago-error',
  '/consejeria/pago-pendiente', '/g/:path*', '/frasco/:path*', '/hola', '/q/:path*',
]
