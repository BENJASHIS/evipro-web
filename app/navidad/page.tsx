import Link from 'next/link'
import Nav from '@/app/components/Nav'
import { T } from '@/app/components/Language'
import { NAVIDAD_FUENTES, NAVIDAD_TEXTO } from '@/lib/navidad-texto'
import { localizedMetadata } from '@/lib/localized-metadata'

export const generateMetadata = () => localizedMetadata('/navidad',
  'Fiestas con menos riesgo | EVIPro',
  'Consejos para disfrutar la Navidad y el Año Nuevo, y qué hacer si ya te pasaste.')

// Mismo código que /altura: verde antes, amarillo si ya pasó, rojo emergencia.
const BORDE = { verde: 'border-[#7bc96f]', amarillo: 'border-[#f2b632]', rojo: 'border-[#e2596a]' }
const ACCESO = 'flex items-center h-full min-h-16 rounded-lg px-5 py-4 font-serif text-lg'
const LLAMAR = 'inline-block rounded px-6 py-3 mt-6 font-medium bg-[#c6283a] text-white'

export default function NavidadPage() {
  return <main className="public-page min-h-screen text-white pb-20">
    <Nav />
    <div className="max-w-3xl mx-auto px-6 pt-10 md:pt-16">
      <h1 className="font-serif text-4xl md:text-6xl mb-4"><T>Fiestas con menos riesgo</T></h1>
      <p className="text-muted text-lg leading-relaxed"><T>Consejos para disfrutar la Navidad y el Año Nuevo, y qué hacer si ya te pasaste.</T></p>
      <p className="text-lg leading-relaxed mt-3"><T>Elige el que te sirva hoy.</T></p>

      <ul className="grid auto-rows-fr sm:grid-cols-2 gap-3 mt-8 mb-14">
        {NAVIDAD_TEXTO.accesos.map(a => <li key={a.id} className={a.id === 'emergencia' ? 'sm:col-span-2' : undefined}>
          <a href={`#${a.id}`} className={`${ACCESO} ${a.id === 'emergencia' ? 'bg-[#c6283a] text-white' : 'border border-strong hover:border-white/50'}`}><T>{a.nombre}</T></a>
        </li>)}
      </ul>

      {NAVIDAD_TEXTO.secciones.map(s => <section key={s.id} id={s.id} className={`scroll-mt-6 mb-12 ${s.color ? `border-l-4 pl-5 ${BORDE[s.color]}` : ''}`}>
        <h2 className="font-serif text-2xl md:text-3xl mb-4"><T>{s.titulo}</T></h2>
        <div className="space-y-3 leading-relaxed text-gray-300">
          {s.antes.map(p => <p key={p}><T>{p}</T></p>)}
          {s.senales && <ul className="list-disc pl-6 space-y-2 text-white text-lg">{s.senales.map(p => <li key={p}><T>{p}</T></li>)}</ul>}
          {s.despues?.map(p => <p key={p}><T>{p}</T></p>)}
        </div>
        {s.llamar && <a href={`tel:${s.llamar}`} className={LLAMAR}><T>{s.llamar === '106' ? 'Llamar al 106 (SAMU)' : 'Llamar al 113, opción 5'}</T></a>}
        {s.altura && <Link href="/altura" className="inline-block mt-5 underline font-medium"><T>Guía para la altura</T></Link>}
      </section>)}

      <section id="fuentes" className="border-t border-subtle pt-8 text-sm text-muted leading-relaxed">
        <h2 className="font-serif text-xl text-white mb-3"><T>Fuentes y más información</T></h2>
        {NAVIDAD_TEXTO.certeza.map(p => <p key={p} className="mb-2"><T>{p}</T></p>)}
        <ul className="space-y-2 my-5">
          {NAVIDAD_FUENTES.map(f => <li key={f.url}><a href={f.url} target="_blank" rel="noopener noreferrer" className="text-brand underline">{f.cita}</a></li>)}
        </ul>
        <p><T>Información educativa de EVIPro. No reemplaza una evaluación médica.</T></p>
      </section>
    </div>
  </main>
}
