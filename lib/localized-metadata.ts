import { getLocale, getUrlLocale } from './locale-server'
import { translate } from './i18n'
import { EN_PATHS, enPath, publicMetadata, SITE_URL } from './seo'

export async function localizedMetadata(path: string, title: string, description: string) {
  const [locale, urlLocale] = await Promise.all([getLocale(), getUrlLocale()])
  const conVersionEn = EN_PATHS.includes(path)
  // La canonical es la dirección que se está viendo: /en/… para la versión en inglés.
  const propia = conVersionEn && urlLocale === 'en' ? enPath(path) : path
  const metadata = publicMetadata(propia, translate(locale, title), translate(locale, description))
  const alternates = conVersionEn
    ? { ...metadata.alternates, languages: {
        'es-PE': new URL(path, SITE_URL).toString(),
        en: new URL(enPath(path), SITE_URL).toString(),
        'x-default': new URL(path, SITE_URL).toString(),
      } }
    : metadata.alternates
  return { ...metadata, alternates, openGraph: { ...metadata.openGraph, locale: locale === 'en' ? 'en_US' : 'es_PE' } }
}
