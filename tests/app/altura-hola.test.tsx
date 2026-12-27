import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
vi.mock('@/app/components/Nav', () => ({ default: () => null }))
const idioma = vi.hoisted(() => ({ actual: 'es' as 'es' | 'en' }))
vi.mock('@/lib/locale-server', () => ({ getLocale: async () => idioma.actual, getUrlLocale: async () => null }))
import AlturaPage, { generateMetadata } from '@/app/altura/page'
import HolaPage from '@/app/hola/page'
import sitemap from '@/app/sitemap'
import { LanguageProvider } from '@/app/components/Language'
import { ALTURA_TEXTO } from '@/lib/altura-texto'
import { NOINDEX_ROUTES, SITE_URL } from '@/lib/seo'
import english from '@/lib/locales/en.json'

beforeEach(() => { idioma.actual = 'es' })

describe('/altura, la guía que abren las tarjetas', () => {
  it('tiene las tres anclas impresas en los QR y un acceso a cada una', () => {
    render(<AlturaPage />)
    for (const [ancla, nombre] of [['verde', 'Antes de subir'], ['amarillo', 'Tus primeros dos días'], ['rojo', 'Si alguien se siente mal']]) {
      expect(document.getElementById(ancla), ancla).not.toBeNull()
      expect(screen.getByRole('link', { name: nombre })).toHaveAttribute('href', `#${ancla}`)
    }
  })
  it('quien ayuda ve las tres señales y puede llamar al 106 con un toque', () => {
    render(<AlturaPage />)
    const rojo = document.getElementById('rojo')!
    for (const senal of [/confusión o que cueste despertarla/i, /tambaleo al caminar/i, /falta de aire en reposo/i]) expect(rojo.textContent).toMatch(senal)
    expect(rojo.querySelector('a[href="tel:106"]')).not.toBeNull()
  })
  it('no lleva precios ni promociones y enlaza a la reserva', () => {
    render(<AlturaPage />)
    expect(document.body.textContent).not.toMatch(/S\/\s?\d|descuento|promoción|gratis para/i)
    expect(screen.getByRole('link', { name: 'Conocer al Dr. Jara y reservar' })).toHaveAttribute('href', '/medicos/dr-jara')
  })
  it('cada frase tiene su versión en inglés', () => {
    const frases = [...ALTURA_TEXTO.accesos.map(a => a.nombre), ...ALTURA_TEXTO.secciones.flatMap(s => [s.titulo, ...s.antes, ...(s.senales ?? []), ...(s.despues ?? [])]), ...ALTURA_TEXTO.certeza]
    expect(frases.length).toBeGreaterThan(35)
    // translate() compara con espacios normales; las cifras llevan espacio que no se parte.
    expect(frases.filter(f => !Object.hasOwn(english, f.replace(/\s+/g, ' ')))).toEqual([])
  })
  it('en inglés sale entera en inglés', async () => {
    render(<LanguageProvider locale="en"><AlturaPage /></LanguageProvider>)
    expect(screen.getByRole('heading', { level: 1, name: 'Altitude guide' })).toBeInTheDocument()
    expect(document.getElementById('rojo')!.textContent).toMatch(/confusion or being hard to wake/i)
    expect(document.body.textContent).not.toMatch(/Descansa|Consulta antes|señales|Si vives/)
    idioma.actual = 'en'
    expect((await generateMetadata()).title).toBe('Altitude guide: Cusco and the Andes | EVIPro')
  })
  it('está en el mapa del sitio', () => { expect(sitemap().map(e => e.url)).toContain(`${SITE_URL}/altura`) })
})

describe('/hola, la puerta del atril', () => {
  it.each([['es', ['Reservar una cita', 'Escribir por WhatsApp', 'Guía para la altura', 'Ver planes']],
    ['en', ['Book an appointment', 'Message us on WhatsApp', 'Altitude guide', 'View plans']]] as const)('en %s muestra los cuatro botones del atril', (locale, nombres) => {
    render(<LanguageProvider locale={locale}><HolaPage /></LanguageProvider>)
    const destinos = nombres.map(name => screen.getByRole('link', { name }).getAttribute('href'))
    expect(destinos[0]).toBe('/medicos/dr-jara/agendar')
    expect(destinos[1]).toMatch(/^https:\/\/wa\.me\/51942185939/)
    // en inglés, la guía apunta a su versión /en/ (mismo idioma que la página)
    expect(destinos.slice(2)).toEqual([locale === 'en' ? '/en/altura' : '/altura', '/planes'])
    if (locale === 'en') expect(document.body.textContent).not.toMatch(/Médico|medicina de altura|emergencia/)
  })
  it('no se indexa', () => { expect(NOINDEX_ROUTES).toContain('/hola') })
})
