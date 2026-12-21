import type { Metadata } from 'next'
import { MEDICO } from '@/lib/home-content'
import type { Doctor } from '@/lib/doctors'

// Destino final verificado: evipro.pe redirige a www.evipro.pe en producción.
export const SITE_URL = 'https://www.evipro.pe'
export const CONSULTA_PATH = '/consulta-cannabis-medicinal'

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

/** Datos estructurados del consultorio para la portada. La dirección sale de
 *  MEDICO.direccion, el único lugar donde se guarda (Carlos, 2026-12-21): no se
 *  escribe aquí una segunda vez. Sin horario: la atención presencial es con cita. */
export function clinicaJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name: 'EVIPro · Medicina Integral',
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo-evipro.png`,
    image: `${SITE_URL}${OG_IMAGE.url}`,
    telephone: '+51942185939',
    address: {
      '@type': 'PostalAddress',
      streetAddress: MEDICO.direccion.split(',')[0].trim(),
      addressLocality: 'Cusco',
      addressRegion: 'Cusco',
      addressCountry: 'PE',
    },
    hasMap: GOOGLE_MAPS_URL,
    areaServed: { '@type': 'Country', name: 'Perú' },
  }
}

/** Datos estructurados de cada médico para su perfil público. */
export function medicoJsonLd(doctor: Doctor) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name: doctor.name,
    url: `${SITE_URL}/medicos/${doctor.slug}`,
    image: `${SITE_URL}${doctor.photo}`,
    description: doctor.bio,
    identifier: [{ '@type': 'PropertyValue', propertyID: 'CMP', value: doctor.cmp }],
    knowsLanguage: doctor.languages.map(l => l.name),
    address: { '@type': 'PostalAddress', addressLocality: doctor.location.split(',')[0].trim(), addressCountry: 'PE' },
    memberOf: { '@type': 'MedicalOrganization', name: 'EVIPro', url: SITE_URL },
  }
}

/** Para <script type="application/ld+json">: evita que un «<» cierre la etiqueta. */
export const jsonLdHtml = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c')
