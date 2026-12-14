// QR cambiables desde /admin/qr: lo impreso es evipro.pe/q/<slug> y en la tabla qr_links se guarda qué abre.
// Las de emergencia (/ayuda, /pulsera, /pulsera-nfc, /mochila) NO pasan por aquí: siempre abren la ayuda.

/** Únicas páginas que un QR puede abrir. Ninguna externa: un QR impreso no debe sacar a nadie de evipro.pe. */
export const DESTINOS_QR: Record<string, string> = {
  '/hola': 'Bienvenida: reservar, WhatsApp, guía y planes',
  '/altura': 'Guía para la altura',
  '/navidad': 'Guía de las fiestas',
  '/ayuda': 'Ayuda: alguien se siente mal',
  '/dudas-del-viajero': 'Dudas del viajero',
  '/consulta-cannabis-medicinal': 'Consulta de cannabis medicinal',
  '/guia-consumo-cannabis': 'Guía sobre el consumo de cannabis',
  '/planes': 'Planes',
  '/medicos/dr-jara': 'Perfil del Dr. Jara',
  '/medicos/dr-jara/agendar': 'Reservar con el Dr. Jara',
}

export const esDestinoQr = (ruta: unknown): ruta is string =>
  typeof ruta === 'string' && Object.hasOwn(DESTINOS_QR, ruta)

export const SLUG_QR = /^[a-z0-9]+(-[a-z0-9]+)*$/
/** Corto a propósito: cuanto más larga la dirección, más denso y difícil de leer el QR. */
const SLUG_MAX = 24

export const slugQr = (nombre: string) =>
  nombre.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-/, '').slice(0, SLUG_MAX).replace(/-$/, '')

/** Un QR impreso nunca queda muerto: sin destino guardado abre la bienvenida, y /guia la guía de altura. */
export const abreQr = (slug: string, guardado?: string | null) =>
  esDestinoQr(guardado) ? guardado : slug === 'guia' ? '/altura' : '/hola'
