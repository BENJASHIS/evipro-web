'use client'

import WhatsAppContact from './WhatsAppContact'
import { useState } from 'react'
import Link from 'next/link'
import Marca from '@/app/components/ui/Marca'
import { LanguageSelect, T, useLanguage } from './Language'
import { rutaEnIdioma } from '@/lib/seo'

// Atención, equipo y comunidad, seguidos de las opciones de cuenta y reserva.
const LINKS = [
  { href: '/consulta-cannabis-medicinal', label: 'Consulta médica' },
  { href: '/medicos', label: 'Equipo médico' },
  { href: '/guia-consumo-cannabis', label: 'Guía de apoyo' },
  { href: '/aliados', label: 'Colaborar' },
  { href: '/planes', label: 'Membresías' },
  { href: '/planes#turista', label: 'Turistas' },
  { href: '/login', label: 'Ingresar' },
]

export default function Nav({ contact = false }: { contact?: boolean }) {
  const { t, locale } = useLanguage()
  const [open, setOpen] = useState(false)

  return (
    <>
    <nav className="relative max-w-5xl mx-auto px-4 sm:px-6 py-4">
      <div className="flex items-center justify-between gap-3">
        <Marca />
        <LanguageSelect />

        {/* Enlaces en escritorio */}
        <div className="hidden lg:flex items-center gap-4 text-xs font-mono text-muted">
          {LINKS.map(l => (
            <Link key={l.href} href={rutaEnIdioma(l.href, locale)} className="hover:text-white transition-colors">{t(l.label)}</Link>
          ))}
          <Link
            href="/medicos"
            className="border border-brand text-brand px-4 py-1.5 rounded hover:bg-brand hover:text-black transition-colors"
          ><T>{"Agendar"}</T></Link>
        </div>

        {/* Botón hamburguesa en móvil */}
        <button
          type="button"
          aria-label={t('Menú')}
          aria-expanded={open}
          onClick={() => setOpen(v => !v)}
          className="lg:hidden flex flex-col items-center justify-center gap-1.5 w-11 h-11 shrink-0"
        >
          <span className={`block h-0.5 w-6 bg-white transition-transform ${open ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`block h-0.5 w-6 bg-white transition-opacity ${open ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 w-6 bg-white transition-transform ${open ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </div>

      {/* Menú desplegable en móvil */}
      {open && (
        <div className="lg:hidden mt-3 flex flex-col gap-1 text-sm font-mono text-muted border-t border-subtle pt-3">
          {LINKS.map(l => (
            <Link
              key={l.href}
              href={rutaEnIdioma(l.href, locale)}
              onClick={() => setOpen(false)}
              className="py-2 hover:text-white transition-colors"
            >
              {t(l.label)}
            </Link>
          ))}
          <Link
            href="/medicos"
            onClick={() => setOpen(false)}
            className="mt-2 border border-brand text-brand px-4 py-2 rounded text-center hover:bg-brand hover:text-black transition-colors"
          ><T>{"Agendar"}</T></Link>
        </div>
      )}
    </nav>
    {contact && <WhatsAppContact fixed />}
    </>
  )
}
