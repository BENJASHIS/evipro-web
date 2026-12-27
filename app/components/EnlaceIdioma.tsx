'use client'

import Link from 'next/link'
import type { ComponentProps } from 'react'
import { useLanguage } from './Language'
import { rutaEnIdioma } from '@/lib/seo'

/** Enlace interno que, en inglés, lleva a la dirección /en/… cuando la página la tiene. */
export default function EnlaceIdioma({ href, ...props }: ComponentProps<typeof Link> & { href: string }) {
  const { locale } = useLanguage()
  return <Link href={rutaEnIdioma(href, locale)} {...props} />
}
