import Link from 'next/link'
import Nav from '@/app/components/Nav'
import { T } from '@/app/components/Language'
import { ALTURA_FUENTES, ALTURA_TEXTO, type Ancla } from '@/lib/altura-texto'
import { localizedMetadata } from '@/lib/localized-metadata'

export const generateMetadata = () => localizedMetadata('/altura',
  'Guía para la altura: Cusco y los Andes | EVIPro',
  'Cómo se siente el mal de altura, cómo cuidarte y cuándo pedir ayuda en Cusco y los Andes. Sin registro.')

// Los mismos colores de las tarjetas impresas.
const FONDO: Record<Ancla, string> = { verde: 'bg-[#2d5a27] text-[#fbf1de]', amarillo: 'bg-[#f2b632] text-[#14251c]', rojo: 'bg-[#c6283a] text-white' }
const BORDE: Record<Ancla, string> = { verde: 'border-[#7bc96f]', amarillo: 'border-[#f2b632]', rojo: 'border-[#e2596a]' }
const LLAMAR = `inline-block rounded px-6 py-3 mt-6 font-medium ${FONDO.rojo}`

export default function AlturaPage() {
  return <main className="public-page min-h-screen text-white pb-20">
    <Nav />
    <div className="max-w-3xl mx-auto px-6 pt-10 md:pt-16">
      <p className="text-brand text-xs font-mono uppercase tracking-widest mb-4"><T>Cusco y los Andes</T></p>
      <h1 className="font-serif text-4xl md:text-6xl mb-4"><T>Guía para la altura</T></h1>
      <p className="text-muted text-lg leading-relaxed"><T>Cómo se siente, cómo cuidarte y cuándo pedir ayuda.</T></p>

      <ul className="grid auto-rows-fr sm:grid-cols-3 gap-3 mt-8 mb-14">
        {ALTURA_TEXTO.accesos.map(a => <li key={a.ancla}>
          <a href={`#${a.ancla}`} className={`flex items-center h-full min-h-16 rounded-lg px-5 py-4 font-serif text-lg ${FONDO[a.ancla]}`}><T>{a.nombre}</T></a>
        </li>)}
      </ul>

      {ALTURA_TEXTO.secciones.map(s => <section key={s.id} id={s.id} className={`scroll-mt-6 mb-12 ${s.color ? `border-l-4 pl-5 ${BORDE[s.color]}` : ''}`}>
        <h2 className="font-serif text-2xl md:text-3xl mb-4"><T>{s.titulo}</T></h2>
        <div className="space-y-3 leading-relaxed text-gray-300">
          {s.antes.map(p => <p key={p}><T>{p}</T></p>)}
          {s.senales && <ul className="list-disc pl-6 space-y-2 text-white text-lg">{s.senales.map(p => <li key={p}><T>{p}</T></li>)}</ul>}
          {s.despues?.map(p => <p key={p}><T>{p}</T></p>)}
        </div>
        {s.llamar && <a href="tel:106" className={LLAMAR}><T>Llamar al 106 (SAMU)</T></a>}
      </section>)}

      <section id="llamar" className="public-panel scroll-mt-6 rounded-lg p-6 mb-12">
        <h2 className="font-serif text-2xl mb-3"><T>A dónde llamar y cómo reservar</T></h2>
        <p className="leading-relaxed"><a href="tel:106" className="underline font-medium">SAMU 106</a>: <T>gratis, las 24 horas, desde cualquier teléfono.</T></p>
        <p className="leading-relaxed mt-3"><T>Para una consulta que no es urgente:</T> <Link href="/medicos/dr-jara" className="underline font-medium"><T>Conocer al Dr. Jara y reservar</T></Link></p>
      </section>

      <section id="fuentes" className="border-t border-subtle pt-8 text-sm text-muted leading-relaxed">
        <h2 className="font-serif text-xl text-white mb-3"><T>Fuentes y más información</T></h2>
        {ALTURA_TEXTO.certeza.map(p => <p key={p} className="mb-2"><T>{p}</T></p>)}
        <ul className="space-y-2 my-5">
          {ALTURA_FUENTES.map(f => <li key={f.url}><a href={f.url} target="_blank" rel="noopener noreferrer" className="text-brand underline">{f.cita}</a></li>)}
        </ul>
        <p><T>Información educativa de EVIPro. No reemplaza una evaluación médica.</T></p>
      </section>
    </div>
  </main>
}
