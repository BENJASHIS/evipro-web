import { createServerSupabaseClient } from '@/lib/supabase-server'
import { cambiarQr, crearQr } from '@/app/admin/actions'
import { DESTINOS_QR } from '@/lib/qr'

type Qr = { slug: string; name: string; destination: string }

const CAMPO = 'border border-subtle rounded bg-ink text-white text-sm px-3 py-2 flex-1 basis-56 min-w-0'
const BOTON = 'border border-subtle hover:border-white/40 text-xs font-mono px-3 py-2 rounded transition-colors'

function Destino({ actual = '/hola' }: { actual?: string }) {
  return (
    <select name="destination" defaultValue={actual} aria-label="Qué página abre" className={CAMPO}>
      {Object.entries(DESTINOS_QR).map(([ruta, nombre]) => <option key={ruta} value={ruta}>{nombre}</option>)}
    </select>
  )
}

export default async function QrPage({ searchParams }: { searchParams: Promise<{ ok?: string; error?: string }> }) {
  const { ok, error: aviso } = await searchParams
  const supabase = await createServerSupabaseClient()
  const { data, error } = await supabase
    .from('qr_links').select('slug, name, destination').order('created_at').limit(200)
  const lista = (data ?? []) as Qr[]

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-light font-serif italic mb-2">Códigos QR</h1>
      <p className="text-muted text-sm mb-6">
        Elige qué página abre cada QR. El cambio vale al instante y no hace falta reimprimir.
        La pulsera y la mochila no están aquí: siempre abren la página de ayuda.
      </p>

      {ok && <p role="status" className="border border-subtle rounded px-4 py-3 text-sm mb-6">Guardado: {ok}</p>}
      {(aviso || error) && (
        <p role="alert" className="border border-subtle rounded px-4 py-3 text-sm mb-6">
          {aviso ?? 'No se pudo leer la lista. Mientras tanto, los QR abren la página de bienvenida.'}
        </p>
      )}

      <div className="space-y-4">
        {lista.map(qr => (
          <form key={qr.slug} action={cambiarQr} className="border border-subtle rounded p-5">
            <input type="hidden" name="slug" value={qr.slug} />
            <p className="text-white text-sm">{qr.name}</p>
            <p className="text-faint text-xs font-mono mb-3">
              evipro.pe/q/{qr.slug} · <a href={`/q/${qr.slug}`} target="_blank" rel="noreferrer" className="underline">Probar</a>
            </p>
            <div className="flex flex-wrap gap-2">
              {/* key: al guardar, el selector se vuelve a montar con lo que quedó en la base. */}
              <Destino key={qr.destination} actual={qr.destination} />
              <button type="submit" className={BOTON}>Guardar</button>
            </div>
          </form>
        ))}
      </div>

      <h2 className="text-lg font-light font-serif italic mt-10 mb-2">Nuevo QR para un local</h2>
      <p className="text-muted text-sm mb-4">
        Uno por local, para saber cuántas visitas trae cada uno. Escribe el nombre del local, no el de una persona.
      </p>
      <form action={crearQr} className="flex flex-wrap gap-2">
        <input name="name" required minLength={3} maxLength={60} placeholder="Farmacia del centro" aria-label="Nombre del local" className={CAMPO} />
        <Destino />
        <button type="submit" className={BOTON}>Crear</button>
      </form>
    </div>
  )
}
