// Aparte de lib/seo.ts a propósito: next.config.ts importa lib/seo.ts y no
// resuelve imports de otros módulos del proyecto al cargar la configuración.
import { MEDICO } from '@/lib/home-content'
import type { Doctor } from '@/lib/doctors'
import { SITE_URL, OG_IMAGE, GOOGLE_MAPS_URL } from '@/lib/seo'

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

/** Datos estructurados de la guía de consumo: quién la revisó y cuándo.
 *  En temas de salud Google da peso a la autoría médica visible. */
export function guiaJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    name: '¿Cuándo conviene pedir ayuda por el consumo de cannabis?',
    url: `${SITE_URL}/guia-consumo-cannabis`,
    inLanguage: 'es-PE',
    lastReviewed: '2026-12',
    reviewedBy: {
      '@type': 'Physician',
      name: 'Dr. Carlos Jara',
      url: `${SITE_URL}/medicos/dr-jara`,
      identifier: [{ '@type': 'PropertyValue', propertyID: 'CMP', value: '82817' }],
    },
    publisher: { '@type': 'MedicalOrganization', name: 'EVIPro', url: SITE_URL },
  }
}

/** Para <script type="application/ld+json">: evita que un «<» cierre la etiqueta. */
export const jsonLdHtml = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c')
