import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
vi.mock('@/app/components/Nav', () => ({ default: () => null }))
const idioma = vi.hoisted(() => ({ actual: 'es' as 'es' | 'en' }))
vi.mock('@/lib/locale-server', () => ({ getLocale: async () => idioma.actual, getUrlLocale: async () => null }))
import AyudaPage, { generateMetadata } from '@/app/ayuda/page'
import sitemap from '@/app/sitemap'
import { LanguageProvider } from '@/app/components/Language'
import { AYUDA_TEXTO } from '@/lib/ayuda-texto'
import { SITE_URL } from '@/lib/seo'
import english from '@/lib/locales/en.json'

beforeEach(() => { idioma.actual = 'es' })

describe('/ayuda, la página que abre la pulsera', () => {
  it('la emergencia va primero, en los accesos y en la página, con el 106 a un toque', () => {
    render(<AyudaPage />)
    expect(AYUDA_TEXTO.accesos[0].id).toBe('emergencia')
    expect(AYUDA_TEXTO.secciones[0].id).toBe('emergencia')
    expect(document.getElementById('emergencia')!.querySelector('a[href="tel:106"]')).not.toBeNull()
    expect(document.getElementById('angustia')!.querySelector('a[href="tel:113"]')).not.toBeNull()
  })
  it('cada acceso lleva a su sección y las guías enlazadas existen', () => {
    render(<AyudaPage />)
    for (const { id, nombre } of AYUDA_TEXTO.accesos) {
      expect(document.getElementById(id), id).not.toBeNull()
      expect(screen.getByRole('link', { name: nombre })).toHaveAttribute('href', `#${id}`)
    }
    const rutas = sitemap().map(e => e.url)
    for (const s of AYUDA_TEXTO.secciones) if (s.enlace) expect(rutas).toContain(`${SITE_URL}${s.enlace.href}`)
    expect(rutas).toContain(`${SITE_URL}/ayuda`)
  })
  it('cada frase tiene su versión en inglés y la página sale entera en inglés', async () => {
    const frases = [...AYUDA_TEXTO.accesos.map(a => a.nombre), ...AYUDA_TEXTO.secciones.flatMap(s => [s.titulo, ...s.antes, ...(s.senales ?? []), ...(s.despues ?? []), ...(s.enlace ? [s.enlace.texto] : [])]), ...AYUDA_TEXTO.certeza]
    expect(frases.filter(f => !Object.hasOwn(english, f))).toEqual([])
    render(<LanguageProvider locale="en"><AyudaPage /></LanguageProvider>)
    expect(screen.getByRole('heading', { level: 1, name: 'Is someone unwell?' })).toBeInTheDocument()
    expect(document.body.textContent).not.toMatch(/Si está|Llama al|Quédate/)
    idioma.actual = 'en'
    expect((await generateMetadata()).title).toBe('Is someone unwell? What to do | EVIPro')
  })
})
