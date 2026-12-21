import Link from 'next/link'
import Nav from '@/app/components/Nav'
import EnlaceIdioma from '@/app/components/EnlaceIdioma'
import { T } from '@/app/components/Language'
import { MEDICO, WHATSAPP } from '@/lib/home-content'
import { localizedMetadata } from '@/lib/localized-metadata'

export const generateMetadata = () => localizedMetadata('/hola',
  'Hola, ¿qué necesitas? | EVIPro',
  'Reserva una cita, escribe por WhatsApp, lee la guía para la altura o mira los planes.')

// Los mismos cuatro accesos que el atril de recepción, en el mismo orden.
const BOTON = 'flex items-center justify-between min-h-18 rounded-lg px-6 py-5 text-lg'
const SUAVE = `${BOTON} border border-strong hover:border-white/50`

export default function HolaPage() {
  return <main className="public-page min-h-screen text-white pb-20">
    <Nav />
    <div className="max-w-xl mx-auto px-6 pt-10 md:pt-16">
      <p className="text-brand text-sm mb-3">{`Dr. ${MEDICO.nombre} · `}<T>{MEDICO.especialidades}</T></p>
      <h1 className="font-serif text-4xl md:text-5xl mb-8"><T>Hola, ¿qué necesitas?</T></h1>
      <div className="grid gap-4">
        <Link href="/medicos/dr-jara/agendar" className={`${BOTON} bg-brand text-black hover:bg-brand-hover font-medium`}><T>Reservar una cita</T><span aria-hidden="true">→</span></Link>
        <a href={`https://wa.me/51${WHATSAPP}`} target="_blank" rel="noopener noreferrer" className={SUAVE}><T>Escribir por WhatsApp</T><span aria-hidden="true">→</span></a>
        <EnlaceIdioma href="/altura" className={SUAVE}><T>Guía para la altura</T><span aria-hidden="true">→</span></EnlaceIdioma>
        <Link href="/planes" className={SUAVE}><T>Ver planes</T><span aria-hidden="true">→</span></Link>
      </div>
      <p className="text-muted text-sm leading-relaxed mt-8"><T>¿Es una emergencia? Llama al</T> <a href="tel:106" className="text-white underline">106 (SAMU)</a>.</p>
      <p className="text-muted text-sm leading-relaxed mt-3"><Link href="/aliados#propuesta" className="underline"><T>¿Representas a una institución? Propón una charla o un material educativo</T></Link></p>
    </div>
  </main>
}
