import { existsSync, readFileSync } from 'node:fs'
import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { DESTINOS_QR, SLUG_QR, abreQr, slugQr } from '@/lib/qr'

const bd = vi.hoisted(() => ({
  fila: null as Record<string, string> | null,
  error: null as { code?: string; message: string } | null,
  escrito: null as Record<string, unknown> | null,
  admin: true,
}))
vi.mock('@/lib/supabase-server', () => {
  const uno = { maybeSingle: async () => ({ data: bd.fila, error: bd.error }) }
  const tabla = {
    select: () => ({
      eq: () => ({ abortSignal: () => uno }),
      order: () => ({ limit: async () => ({ data: bd.fila ? [bd.fila] : [], error: bd.error }) }),
    }),
    update: (x: Record<string, unknown>) => { bd.escrito = x; return { eq: () => ({ select: () => uno }) } },
    insert: async (x: Record<string, unknown>) => { bd.escrito = x; return { error: bd.error } },
  }
  return { createServiceClient: () => ({ from: () => tabla }), createServerSupabaseClient: async () => ({ from: () => tabla }) }
})
vi.mock('@/lib/admin-guard', () => ({ requireAdmin: async () => { if (!bd.admin) throw new Error('No autorizado') } }))
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }))
vi.mock('next/navigation', () => ({ redirect: (a: string) => { throw new Error(`IR ${decodeURIComponent(a)}`) } }))

import { GET } from '../app/q/[slug]/route'
import { cambiarQr, crearQr } from '../app/admin/actions'
import QrPage from '../app/admin/qr/page'

const abrir = async (slug: string) =>
  GET(new Request('https://www.evipro.pe/q/x'), { params: Promise.resolve({ slug }) })
const destino = async (slug: string) => (await abrir(slug)).headers.get('location')
const datos = (x: Record<string, string>) => {
  const f = new FormData()
  Object.entries(x).forEach(([k, v]) => f.set(k, v))
  return f
}

beforeEach(() => {
  Object.assign(bd, { fila: null, error: null, escrito: null, admin: true })
  vi.spyOn(console, 'error').mockImplementation(() => {})
})

describe('evipro.pe/q/<slug>', () => {
  it('abre lo guardado, cuenta el origen y el celular no lo memoriza', async () => {
    bd.fila = { destination: '/altura' }
    const r = await abrir('Puerta')
    expect(r.status).toBe(307)
    expect(r.headers.get('location')).toBe('/altura?utm_source=puerta&utm_medium=qr')
    expect(r.headers.get('cache-control')).toBe('no-store')
  })

  it('un QR impreso nunca queda muerto: sin registrar, base caída o destino que no está en la lista', async () => {
    expect(await destino('sin-registrar')).toMatch(/^\/hola\?/)
    bd.error = { message: 'caída' }
    expect(await destino('puerta')).toMatch(/^\/hola\?/)
    expect(await destino('guia')).toMatch(/^\/altura\?/)
    bd.error = null
    for (const destination of ['https://otro.com', '//otro.com', '/admin', 'constructor']) {
      bd.fila = { destination }
      expect(await destino('puerta')).toMatch(/^\/hola\?/)
    }
  })

  it('un slug raro no llega a la dirección final', async () => {
    expect(await destino('a b\r\nx')).toBe('/hola')
  })
})

it('cada destino ofrecido tiene su página', () => {
  for (const ruta of Object.keys(DESTINOS_QR)) {
    expect(existsSync(`app${ruta.replace('/medicos/dr-jara', '/medicos/[slug]')}/page.tsx`), ruta).toBe(true)
  }
})

it('la migración 039 arranca con destinos y direcciones válidos, incluido lo que ya está impreso', () => {
  const sql = readFileSync('supabase/migrations/039_qr_links.sql', 'utf8')
  const filas = [...sql.matchAll(/^ {2}\('([^']+)', '[^']+', '([^']+)'\)/gm)]
  expect(filas.map(f => f[1])).toEqual(['puerta', 'tarjeta', 'aliado', 'tarjeta-aliado', 'guia'])
  for (const [, slug, ruta] of filas) {
    expect(slug).toMatch(SLUG_QR)
    expect(abreQr(slug, ruta)).toBe(ruta)
  }
  expect(sql).toContain('enable row level security')
})

it('el nombre del local se vuelve una dirección corta', () => {
  expect(slugQr('Farmacia Ñusta & Salud')).toBe('farmacia-nusta-salud')
  const largo = slugQr('¡Hospedaje Los Andes del Cusco Antiguo!')
  expect(largo).toMatch(SLUG_QR)
  expect(largo.length).toBeLessThanOrEqual(24)
})

describe('panel de QR', () => {
  it('solo el administrador cambia o crea', async () => {
    bd.admin = false
    await expect(cambiarQr(datos({ slug: 'puerta', destination: '/altura' }))).rejects.toThrow('No autorizado')
    await expect(crearQr(datos({ name: 'Farmacia', destination: '/hola' }))).rejects.toThrow('No autorizado')
    expect(bd.escrito).toBeNull()
  })

  it('no acepta un destino fuera de la lista', async () => {
    await expect(cambiarQr(datos({ slug: 'puerta', destination: 'https://otro.com' }))).rejects.toThrow('Destino invalido')
    await expect(crearQr(datos({ name: 'Farmacia', destination: '/admin' }))).rejects.toThrow('Destino invalido')
    expect(bd.escrito).toBeNull()
  })

  it('guarda el cambio y crea un QR por local; si el nombre se repite, lo dice', async () => {
    bd.fila = { name: 'Tarjeta personal' }
    await expect(cambiarQr(datos({ slug: 'tarjeta', destination: '/altura' }))).rejects.toThrow('IR /admin/qr?ok=Tarjeta personal')
    expect(bd.escrito).toMatchObject({ destination: '/altura' })
    await expect(crearQr(datos({ name: 'Farmacia Centro', destination: '/hola' }))).rejects.toThrow('evipro.pe/q/farmacia-centro')
    expect(bd.escrito).toEqual({ slug: 'farmacia-centro', name: 'Farmacia Centro', destination: '/hola' })
    bd.error = { code: '23505', message: 'duplicado' }
    await expect(crearQr(datos({ name: 'Farmacia Centro', destination: '/hola' }))).rejects.toThrow('Ya existe')
  })

  it('muestra cada QR con lo que abre hoy', async () => {
    bd.fila = { slug: 'puerta', name: 'Acrílico del consultorio', destination: '/altura' }
    render(await QrPage({ searchParams: Promise.resolve({}) }))
    const tarjeta = screen.getByText('Acrílico del consultorio').closest('form')!
    expect(tarjeta.querySelector('select')!.value).toBe('/altura')
    expect(tarjeta.textContent).toContain('evipro.pe/q/puerta')
  })
})
