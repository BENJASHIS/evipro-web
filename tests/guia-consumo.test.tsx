import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import Guia from '@/app/guia-consumo-cannabis/page'
import sitemap from '@/app/sitemap'

vi.mock('next/navigation', () => ({ useRouter: () => ({ refresh: vi.fn() }), usePathname: () => '/' }))
vi.mock('@/lib/locale-server', () => ({ getLocale: async () => 'es', getUrlLocale: async () => null }))

describe('guía pública de consumo', () => {
  it('presenta ayuda, urgencias y fuentes sin dirigir a consulta de cannabis medicinal', async () => {
    render(await Guia())
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('¿Cuándo conviene pedir ayuda por el consumo de cannabis?')
    expect(screen.getByText(/no ha evaluado la calidad/)).toBeVisible()
    expect(screen.getByText(/no forma parte del equipo/)).toBeVisible()
    expect(screen.getByRole('article').querySelector('a[href="/consulta-cannabis-medicinal"]')).toBeNull()
    expect(sitemap().some(entry => entry.url.endsWith('/guia-consumo-cannabis'))).toBe(true)
  })
})
