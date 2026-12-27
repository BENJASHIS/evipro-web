import { cookies, headers } from 'next/headers'
import { cache } from 'react'
import { detectLocale, isLocale, LOCALE_COOKIE, type Locale } from './i18n'
import { URL_LOCALE_HEADER } from './seo'

/** Idioma que fija la dirección (/en/…), si la página se sirvió desde una. */
export const getUrlLocale = cache(async (): Promise<Locale | null> => {
  const value = (await headers()).get(URL_LOCALE_HEADER)
  return isLocale(value) ? value : null
})

export const getLocale = cache(async () => {
  const urlLocale = await getUrlLocale()
  if (urlLocale) return urlLocale
  const [jar, requestHeaders] = await Promise.all([cookies(), headers()])
  return detectLocale(jar.get(LOCALE_COOKIE)?.value, requestHeaders.get('accept-language') ?? '')
})
