import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
vi.mock('@/app/components/Nav', () => ({ default: () => null }))
const idioma = vi.hoisted(() => ({ actual: 'es' as 'es' | 'en' }))
vi.mock('@/lib/locale-server', () => ({ getLocale: async () => idioma.actual, getUrlLocale: async () => null }))
import NavidadPage, { generateMetadata } from '@/app/navidad/page'
import sitemap from '@/app/sitemap'
import { LanguageProvider } from '@/app/components/Language'
import { NAVIDAD_TEXTO } from '@/lib/navidad-texto'
import { SITE_URL } from '@/lib/seo'
import english from '@/lib/locales/en.json'

beforeEach(() => { idioma.actual = 'es' })

describe('/navidad, la guía que abren las tarjetas de fiestas', () => {
  it('cada acceso lleva a una sección y el de emergencia va primero', () => {
    render(<NavidadPage />)
    expect(NAVIDAD_TEXTO.accesos[0].id).toBe('emergencia')
    for (const { id, nombre } of NAVIDAD_TEXTO.accesos) {
      expect(document.getElementById(id), id).not.toBeNull()
      expect(screen.getByRole('link', { name: nombre })).toHaveAttribute('href', `#${id}`)
    }
  })
  it('se puede llamar con un toque al 106 y, si pesa el ánimo, al 113', () => {
    render(<NavidadPage />)
    for (const id of ['emergencia', 'drogas-ya']) expect(document.getElementById(id)!.querySelector('a[href="tel:106"]'), id).not.toBeNull()
    expect(document.getElementById('animo')!.querySelector('a[href="tel:113"]')).not.toBeNull()
    expect(document.getElementById('altura')!.querySelector('a[href="/altura"]')).not.toBeNull()
  })
  it('no lleva precios ni promociones', () => {
    render(<NavidadPage />)
    expect(document.body.textContent).not.toMatch(/S\/\s?\d|descuento|promoción/i)
  })
  it('cada frase tiene su versión en inglés', () => {
    const frases = [...NAVIDAD_TEXTO.accesos.map(a => a.nombre), ...NAVIDAD_TEXTO.secciones.flatMap(s => [s.titulo, ...s.antes, ...(s.senales ?? []), ...(s.despues ?? [])]), ...NAVIDAD_TEXTO.certeza]
    expect(frases.length).toBeGreaterThan(60)
    expect(frases.filter(f => !Object.hasOwn(english, f))).toEqual([])
  })
  it('en inglés sale entera en inglés', async () => {
    render(<LanguageProvider locale="en"><NavidadPage /></LanguageProvider>)
    expect(screen.getByRole('heading', { level: 1, name: 'Holidays with less risk' })).toBeInTheDocument()
    expect(document.getElementById('emergencia')!.textContent).toMatch(/cannot be woken up/i)
    expect(document.body.textContent).not.toMatch(/Si tienes|Llama al|antes de|ya te pasaste/)
    idioma.actual = 'en'
    expect((await generateMetadata()).title).toBe('Holidays with less risk | EVIPro')
  })
  it('está en el mapa del sitio', () => { expect(sitemap().map(e => e.url)).toContain(`${SITE_URL}/navidad`) })
})
