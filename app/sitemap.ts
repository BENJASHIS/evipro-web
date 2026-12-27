import type { MetadataRoute } from 'next'
import { DOCTORS } from '@/lib/doctors'
import { CONSULTA_PATH, EN_PATHS, enPath, SITE_URL } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  // Solo páginas públicas canónicas. Sin fechas de modificación inventadas,
  // formularios, tokens, redirects ni consultas a datos de pacientes.
  const paths = [
    '/', CONSULTA_PATH, '/medicos', '/planes', '/aliados', '/dudas-del-viajero', '/altura', '/navidad', '/ayuda', '/guia-consumo-cannabis', '/ia-en-salud',
    '/terminos', '/politica-devoluciones',
    ...DOCTORS.map(doctor => `/medicos/${doctor.slug}`),
  ]
  const url = (path: string) => new URL(path, SITE_URL).toString()
  // Las páginas con versión en inglés declaran las dos direcciones (hreflang).
  const idiomas = (path: string) => EN_PATHS.includes(path)
    ? { alternates: { languages: { 'es-PE': url(path), en: url(enPath(path)) } } }
    : {}
  return [
    ...paths.map(path => ({ url: url(path), ...idiomas(path) })),
    ...EN_PATHS.map(path => ({ url: url(enPath(path)), ...idiomas(path) })),
  ]
}
