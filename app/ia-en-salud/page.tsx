import Nav from '@/app/components/Nav'
import { T } from '@/app/components/Language'
import { localizedMetadata } from '@/lib/localized-metadata'

// Asesoría en IA y procesos para equipos de salud (Carlos, 2026-12-21). No es
// atención médica: va aparte de la consulta y no lleva precios ni promociones.
// Imagen propia al compartir: la general de la web habla de la consulta de cannabis.
const IMAGEN = {
  url: '/images/og-ia-en-salud.png', width: 1200, height: 630,
  alt: 'EVIPro · Asesoría en IA y procesos · Dr. Carlos Jara, CMP 82817',
}

export async function generateMetadata() {
  const metadata = await localizedMetadata('/ia-en-salud',
    'Asesoría en inteligencia artificial para salud | EVIPro',
    'Asesoría para consultorios, clínicas y equipos de auditoría médica que quieren usar la IA con criterio clínico y mejorar sus procesos, cuidando los datos de los pacientes.')
  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, images: [IMAGEN] },
    twitter: { ...metadata.twitter, images: [IMAGEN.url] },
  }
}

const CONTACTO = 'mailto:consulta@evipro.pe?subject=Asesor%C3%ADa%20en%20IA'

const PARA_QUIEN = [
  'Consultorios y clínicas pequeñas',
  'IPRESS y equipos de gestión',
  'Equipos de auditoría médica y de seguros',
  'Colegas que quieren usar la IA en su práctica',
  'Negocios y equipos de otros rubros que quieren ordenar sus procesos',
]

const QUE_OFREZCO = [
  { titulo: 'Diagnóstico de procesos', texto: 'Revisamos juntos cómo trabajan hoy tu agenda, tu historia clínica, la auditoría de expedientes o tus reportes, y dónde la IA ahorra tiempo de verdad.' },
  { titulo: 'Uso seguro de la IA con datos de pacientes', texto: 'Qué se puede compartir con una herramienta de IA y qué no, dentro de la Ley 29733 de Protección de Datos Personales.' },
  { titulo: 'Capacitación en el momento', texto: 'No dicto cursos aparte. Mientras mejoramos un proceso, enseño a cada persona lo esencial que necesita saber para que funcione, en su propio trabajo y cuando le toca hacerlo.' },
  { titulo: 'Herramientas a medida', texto: 'Prototipos sencillos para una tarea concreta de tu equipo, pensados para que los uses tú.' },
]

const FORMATOS = [
  { titulo: 'Diagnóstico corto', texto: 'Una revisión de tu proceso con propuestas concretas.' },
  { titulo: 'Acompañamiento por meses', texto: 'Para implementar los cambios y ajustarlos con tu equipo, que aprende sobre la marcha.' },
]

export default function IaEnSalud() {
  return <main className="public-page min-h-screen text-white pb-20">
    <Nav />
    <div className="max-w-5xl mx-auto px-6 pt-16">
      <p className="text-brand text-xs font-mono uppercase tracking-widest mb-5"><T>{"Asesoría · Inteligencia artificial en salud"}</T></p>
      <h1 className="font-serif text-4xl md:text-6xl mb-6"><T>{"IA en salud, aplicada a tu forma de trabajar"}</T></h1>
      <p className="text-muted text-lg max-w-2xl leading-relaxed"><T>{"Ayudo a consultorios, clínicas y equipos de auditoría médica a usar la inteligencia artificial con criterio clínico y a mejorar sus procesos, cuidando los datos de los pacientes."}</T></p>
      <a href={CONTACTO} className="inline-block text-brand underline mt-6"><T>{"Conversemos sobre tu proceso →"}</T></a>

      <aside className="public-panel rounded-lg p-6 my-12">
        <p className="text-sm leading-relaxed"><T>{"Esta asesoría no es atención médica ni incluye consultas a pacientes. Si buscas una consulta, está en la página de consulta médica."}</T></p>
      </aside>

      <section aria-labelledby="para-quien" className="border-t border-subtle pt-10">
        <h2 id="para-quien" className="font-serif text-3xl mb-6"><T>{"Para quién es"}</T></h2>
        <ul className="grid md:grid-cols-2 gap-x-10 gap-y-3 text-muted">
          {PARA_QUIEN.map(item => <li key={item}><T>{item}</T></li>)}
        </ul>
      </section>

      <section aria-labelledby="que-ofrezco" className="border-t border-subtle mt-14 pt-10">
        <h2 id="que-ofrezco" className="font-serif text-3xl mb-8"><T>{"Qué ofrezco"}</T></h2>
        <div className="grid md:grid-cols-2 gap-10">
          {QUE_OFREZCO.map(item => <article key={item.titulo}>
            <h3 className="text-xl mb-3"><T>{item.titulo}</T></h3>
            <p className="text-muted leading-relaxed"><T>{item.texto}</T></p>
          </article>)}
        </div>
      </section>

      <section aria-labelledby="otros-rubros" className="public-panel rounded-lg p-6 mt-14 max-w-3xl">
        <h2 id="otros-rubros" className="font-serif text-2xl mb-3"><T>{"¿Tu equipo no es de salud?"}</T></h2>
        <p className="text-muted leading-relaxed"><T>{"La salud es mi especialidad, pero la forma de trabajar sirve para cualquier proceso: entender cómo lo hacen hoy, quitar los pasos que sobran y usar la IA donde de verdad ahorra tiempo. Si tienes un negocio o un equipo de otro rubro, también conversemos."}</T></p>
      </section>

      <section aria-labelledby="por-que" className="border-t border-subtle mt-14 pt-10 max-w-3xl">
        <h2 id="por-que" className="font-serif text-3xl mb-6"><T>{"Quién te asesora"}</T></h2>
        <p className="text-muted leading-relaxed"><T>{"Soy el Dr. Carlos Jara (CMP 82817), médico auditor. Desarrollo mis propias herramientas: la plataforma EVIPro y una herramienta para la auditoría de expedientes. Me formé en Inteligencia Artificial en Salud en el INSN San Borja, hasta el nivel avanzado, y en Auditoría Médica en la UNSAAC."}</T></p>
      </section>

      <section aria-labelledby="formatos" className="border-t border-subtle mt-14 pt-10">
        <h2 id="formatos" className="font-serif text-3xl mb-8"><T>{"Formatos"}</T></h2>
        <div className="grid md:grid-cols-2 gap-10">
          {FORMATOS.map(item => <article key={item.titulo}>
            <h3 className="text-xl mb-3"><T>{item.titulo}</T></h3>
            <p className="text-muted leading-relaxed"><T>{item.texto}</T></p>
          </article>)}
        </div>
      </section>

      <section className="border-t border-subtle mt-14 pt-10">
        <h2 className="font-serif text-3xl mb-4"><T>{"Conversemos sobre tu proceso"}</T></h2>
        <p className="text-muted max-w-2xl leading-relaxed mb-6"><T>{"Cuéntame qué hace tu equipo y qué te gustaría mejorar. No envíes datos de pacientes en este primer mensaje."}</T></p>
        <a href={CONTACTO} className="inline-flex min-h-12 items-center border border-current rounded-full px-6 text-sm hover:bg-white/5"><T>{"Escribir a consulta@evipro.pe"}</T></a>
      </section>
    </div>
  </main>
}
