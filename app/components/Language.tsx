'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { translate, type Locale } from '@/lib/i18n'
import { EN_PATHS, enPath } from '@/lib/seo'

const LanguageContext = createContext<Locale>('es')

export function LanguageProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LanguageContext.Provider value={locale}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const locale = useContext(LanguageContext)
  return { locale, t: (source: string) => translate(locale, source) }
}

/** Rellena los {marcadores} de un texto ya traducido (para atributos como aria-label, donde no cabe <T>). */
export function interpolar(texto: string, values?: Record<string, string | number>) {
  return texto.replace(/\{(\w+)\}/g, (match, key: string) =>
    values && Object.hasOwn(values, key) ? String(values[key]) : match)
}

export function T({ children, values }: { children: string; values?: Record<string, string | number> }) {
  const { t } = useLanguage()
  return interpolar(t(children), values)
}

export function LanguageSelect() {
  const { locale } = useLanguage()
  const router = useRouter()
  const pathname = usePathname() ?? ''
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(false)
  return <div className="flex flex-col items-end shrink-0">
    <select
      aria-label="Idioma / Language"
      value={locale}
      disabled={busy}
      className="max-w-32 rounded border border-subtle bg-ink px-2 py-2 text-xs text-white"
      onChange={async event => {
        // Se lee antes del await: al ser un select controlado, React devuelve su valor
        // al idioma actual en cuanto termina la parte síncrona del evento.
        const elegido = event.target.value
        setBusy(true)
        setError(false)
        try {
          const response = await fetch('/api/locale', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ locale: elegido }),
          })
          if (!response.ok) throw new Error('locale')
          // En las páginas con dirección propia en inglés, el idioma va en la dirección.
          // La dirección real del navegador: usePathname da la ruta interna tras la reescritura de /en/…
          const actual = typeof window === 'undefined' ? pathname : window.location.pathname
          const enIngles = actual.startsWith('/en/')
          const base = enIngles ? actual.slice(3) : actual
          // Carga completa: con router.push el layout (que guarda el idioma) no se vuelve a pintar.
          if (EN_PATHS.includes(base) && (elegido === 'en') !== enIngles) {
            window.location.assign(elegido === 'en' ? enPath(base) : base)
          } else router.refresh()
        } catch { setError(true) }
        finally { setBusy(false) }
      }}
    >
      <option value="es">Español</option>
      <option value="en">English</option>
    </select>
    {error && <p role="alert" className="text-xs text-red-400"><T>No se pudo cambiar el idioma. Intenta de nuevo.</T></p>}
  </div>
}
