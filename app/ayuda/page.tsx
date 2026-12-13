import Nav from '@/app/components/Nav'
import { GuiaSecciones } from '@/app/components/GuiaSecciones'
import { T } from '@/app/components/Language'
import { AYUDA_FUENTES, AYUDA_TEXTO } from '@/lib/ayuda-texto'
import { localizedMetadata } from '@/lib/localized-metadata'

export const generateMetadata = () => localizedMetadata('/ayuda',
  '¿Alguien se siente mal? Qué hacer | EVIPro',
  'Señales de emergencia y qué hacer si alguien se siente mal por la altura, el cannabis, el alcohol u otras drogas.')

// La abre la pulsera: quien llega está ayudando a otra persona y tiene prisa. Primero la emergencia.
export default function AyudaPage() {
  return <main className="public-page min-h-screen text-white pb-20">
    <Nav />
    <div className="max-w-3xl mx-auto px-6 pt-10 md:pt-16">
      <h1 className="font-serif text-4xl md:text-6xl mb-4"><T>¿Alguien se siente mal?</T></h1>
      <p className="text-muted text-lg leading-relaxed"><T>Mira primero las señales de emergencia. Si no tiene ninguna, elige qué le pasa.</T></p>
      <GuiaSecciones accesos={AYUDA_TEXTO.accesos} secciones={AYUDA_TEXTO.secciones} certeza={AYUDA_TEXTO.certeza} fuentes={AYUDA_FUENTES} />
    </div>
  </main>
}
