import Nav from '@/app/components/Nav'
import { GuiaSecciones } from '@/app/components/GuiaSecciones'
import { T } from '@/app/components/Language'
import { NAVIDAD_FUENTES, NAVIDAD_TEXTO } from '@/lib/navidad-texto'
import { localizedMetadata } from '@/lib/localized-metadata'

export const generateMetadata = () => localizedMetadata('/navidad',
  'Fiestas con menos riesgo | EVIPro',
  'Consejos para disfrutar la Navidad y el Año Nuevo, y qué hacer si ya te pasaste.')

export default function NavidadPage() {
  return <main className="public-page min-h-screen text-white pb-20">
    <Nav />
    <div className="max-w-3xl mx-auto px-6 pt-10 md:pt-16">
      <h1 className="font-serif text-4xl md:text-6xl mb-4"><T>Fiestas con menos riesgo</T></h1>
      <p className="text-muted text-lg leading-relaxed"><T>Consejos para disfrutar la Navidad y el Año Nuevo, y qué hacer si ya te pasaste.</T></p>
      <p className="text-lg leading-relaxed mt-3"><T>Elige el que te sirva hoy.</T></p>
      <GuiaSecciones accesos={NAVIDAD_TEXTO.accesos} secciones={NAVIDAD_TEXTO.secciones} certeza={NAVIDAD_TEXTO.certeza} fuentes={NAVIDAD_FUENTES} />
    </div>
  </main>
}
