import { T } from '@/app/components/Language'
import { GOOGLE_MAPS_URL } from '@/lib/seo'
import EnlaceIdioma from '@/app/components/EnlaceIdioma'

// Sin testimonios de pacientes en la portada (art. 75 del Código de Ética del CMP): solo un enlace
// neutral a la ficha de Google Maps, donde cada visitante lee las opiniones por su cuenta. Decisión de Carlos, 2026-12-21.
export function OpinionGoogle() {
  return <section className="home-section border-t border-subtle px-6 py-16" aria-labelledby="opinion-google">
    <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 md:gap-12">
      <h2 id="opinion-google" className="text-xs font-mono uppercase tracking-widest"><T>Opiniones en Google</T></h2>
      <div className="md:col-span-2">
        <p className="text-muted leading-relaxed"><T>Las opiniones sobre EVIPro están publicadas en Google Maps.</T></p>
        <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="inline-block text-brand underline text-sm mt-5"><T>Ver opiniones en Google Maps ↗</T></a>
      </div>
    </div>
  </section>
}

export function DudasViajero() {
  return <section className="home-section border-t border-subtle px-6 py-16" aria-labelledby="viajero-titulo">
    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 md:gap-12">
      <div>
        <p className="text-brand text-xs font-mono uppercase tracking-widest mb-4"><T>Cusco y los Andes</T></p>
        <h2 id="viajero-titulo" className="font-serif text-3xl md:text-4xl"><T>¿Preparando tu viaje?</T></h2>
      </div>
      <div>
        <p className="text-muted leading-relaxed"><T>Lee las preguntas frecuentes y envíanos una duda general. Estamos construyendo un espacio útil para quienes visitan Cusco y los Andes, sin necesidad de registrarse.</T></p>
        <EnlaceIdioma href="/dudas-del-viajero" className="inline-block text-brand underline mt-5"><T>Explorar Dudas del viajero →</T></EnlaceIdioma>
      </div>
    </div>
  </section>
}
