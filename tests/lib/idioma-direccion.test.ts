// @vitest-environment node
import { expect, it, vi } from 'vitest'
import { NextRequest } from 'next/server'
vi.mock('@supabase/ssr', () => ({ createServerClient: () => ({ auth: { getUser: vi.fn() } }) }))
import { proxy } from '@/proxy'
import { rutaEnIdioma, URL_LOCALE_HEADER } from '@/lib/seo'
import { LOCALE_COOKIE } from '@/lib/i18n'

it('la dirección en español se ve en español aunque la cookie recuerde el inglés', async () => {
  const request = new NextRequest('https://www.evipro.pe/ia-en-salud', { headers: { cookie: `${LOCALE_COOKIE}=en` } })
  const response = await proxy(request)
  expect(response.headers.get(`x-middleware-request-${URL_LOCALE_HEADER}`)).toBe('es')
  expect(response.cookies.get(LOCALE_COOKIE)?.value).toBe('es')
})

it('la dirección /en/ se ve en inglés y lo recuerda', async () => {
  const response = await proxy(new NextRequest('https://www.evipro.pe/en/ia-en-salud'))
  expect(response.headers.get(`x-middleware-request-${URL_LOCALE_HEADER}`)).toBe('en')
  expect(response.cookies.get(LOCALE_COOKIE)?.value).toBe('en')
})

it('en inglés, los enlaces a páginas con versión /en/ van a esa versión', () => {
  expect(rutaEnIdioma('/ia-en-salud', 'en')).toBe('/en/ia-en-salud')
  expect(rutaEnIdioma('/dudas-del-viajero#faq', 'en')).toBe('/en/dudas-del-viajero#faq')
  expect(rutaEnIdioma('/ia-en-salud', 'es')).toBe('/ia-en-salud')
  expect(rutaEnIdioma('/planes', 'en')).toBe('/planes')
})
