import { describe, it, expect } from 'vitest'
import nextConfig from '../next.config'
import { DOCTORS } from '@/lib/doctors'
import english from '@/lib/locales/en.json'

// Estas direcciones van impresas en las tarjetas (QR y NFC): si dejan de
// funcionar, la tarjeta ya repartida no se puede corregir.
describe('direcciones cortas de las tarjetas', () => {
  it.each([['/jara', 'dr-jara'], ['/vera', 'dr-vera']])('%s lleva al perfil de %s', async (corta, slug) => {
    const redirects = await nextConfig.redirects!()
    const r = (redirects as { source: string; destination: string; permanent: boolean }[]).find(x => x.source === corta)
    expect(r?.destination).toBe(`/medicos/${slug}`)
    expect(DOCTORS.some(d => d.slug === slug)).toBe(true)
    // Temporal: un 308 queda guardado en el celular y ya no se podría cambiar el destino.
    expect(r?.permanent).toBe(false)
  })
})

it('/guia abre la guía de la temporada y su destino se puede cambiar; /navidad tiene página propia', async () => {
  const redirects = await nextConfig.redirects!() as { source: string; destination: string; permanent: boolean }[]
  const guia = redirects.find(x => x.source === '/guia')
  expect(['/navidad', '/altura']).toContain(guia?.destination)
  expect(guia?.permanent).toBe(false)
  expect(redirects.some(x => x.source === '/navidad')).toBe(false)
})

it.each(['/pulsera', '/pulsera-nfc'])('%s abre la página de ayuda y su destino se puede cambiar', async corta => {
  const r = (await nextConfig.redirects!() as { source: string; destination: string; permanent: boolean }[]).find(x => x.source === corta)
  expect(r?.destination.split('?')[0]).toBe('/ayuda')
  expect(r?.permanent).toBe(false)
})

it('el perfil del Dr. Vera dice que también atiende presencial en Abancay', () => {
  const vera = DOCTORS.find(d => d.slug === 'dr-vera')!
  expect(vera.modality).toMatch(/Teleconsulta/)
  expect(vera.modality).toMatch(/Presencial en Abancay/)
})

it.each(DOCTORS.map(d => [d.slug, d.modality]))('la modalidad de %s tiene su versión en inglés', (_, modalidad) => {
  expect(Object.hasOwn(english, modalidad)).toBe(true)
})
