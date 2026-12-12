'use client'
import { T, useLanguage } from '@/app/components/Language'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Turnstile, { TURNSTILE_CLIENT_ENABLED } from '@/app/components/Turnstile'
import { MEDICO } from '@/lib/home-content'
import type { Doctor } from '@/lib/doctors'
import { agendaDe, proximosDias } from '@/lib/booking-validation'
import { MODALITY_LABELS, MODALITY_DURATION, getPrice, type Modality } from '@/lib/counseling'
import { CONSULTA_MODALITY_LABELS, escaleraReserva, esConvenio, precioConsulta, precioReferencia, PRECIOS_CONSULTA, type ModalidadReserva } from '@/lib/consulta-pricing'
import { ALIADOS } from '@/lib/aliados'
import PagoReserva from './PagoReserva'

type AnyModality = Modality | ModalidadReserva
const CONSULTA_MODS: ModalidadReserva[] = ['virtual', 'presencial', 'domicilio']
const SLOT_MODS: AnyModality[] = ['video', 'presencial', 'virtual']
const isConsulta = (m: AnyModality): m is ModalidadReserva => (CONSULTA_MODS as string[]).includes(m)
const needsSlot = (m: AnyModality) => (SLOT_MODS as string[]).includes(m)
// La última opción incluye las siguientes: presencial llega a «Tercera o más»; virtual, a «Quinta o más».
const NOMBRE_VISITA = ['', 'Primera consulta', 'Segunda consulta', 'Tercera consulta', 'Cuarta consulta']
const ULTIMA_VISITA: Record<number, string> = { 3: 'Tercera o más', 5: 'Quinta o más' }
const labelOf = (m: AnyModality) =>
  isConsulta(m) ? CONSULTA_MODALITY_LABELS[m] : MODALITY_LABELS[m as Modality]

function formatDate(d: Date, locale: string): string {
  return d.toLocaleDateString(locale === 'en' ? 'en-GB' : 'es-PE', { weekday: 'short', day: 'numeric', month: 'short' })
}
function toISODate(d: Date): string {
  return d.toISOString().split('T')[0]
}

export default function AgendarForm({ doctor }: { doctor: Doctor }) {
  const { locale, t } = useLanguage()
  // Con pago al reservar (Yape/Plin) la mayoría consulta virtual: queda marcada de entrada.
  const cobraAlReservar = !!doctor.pagoAlReservar
  const [modality, setModality] = useState<AnyModality | null>(cobraAlReservar ? 'virtual' : null)
  const [visita, setVisita] = useState(1)
  const [reservaPago, setReservaPago] = useState<string | null>(null)
  const [convenio, setConvenio] = useState<string | undefined>()
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [note, setNote] = useState('')
  const [autorizaDatos, setAutorizaDatos] = useState(false)
  const [isFirst, setIsFirst] = useState<boolean | null>(null)
  const [loading, setLoading] = useState(false)
  const [bookingId, setBookingId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [bookedSlots, setBookedSlots] = useState<Set<string>>(new Set())
  const [turnstileToken, setTurnstileToken] = useState('')
  const [turnstileReset, setTurnstileReset] = useState(0)

  const { days, schedule: SCHEDULE } = agendaDe(doctor)
  const weekdays = proximosDias(days, 7)
  const consejeriaMods = doctor.counseling?.available ? (doctor.counseling.modalities ?? []) : []
  const price = modality && !isConsulta(modality) ? getPrice(modality as Modality, false) : null
  const aliado = convenio ? ALIADOS.find(a => a.slug === convenio) : undefined

  // El enlace de vuelta (Mercado Pago, o el paciente que reabre la página) trae ?reserva=<id>;
  // el de un aliado que manda pacientes, ?convenio=<slug> (el servidor vuelve a calcular el precio).
  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const id = q.get('reserva')
    const c = q.get('convenio')
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (id) setReservaPago(id)
    if (esConvenio(c)) setConvenio(c)
  }, [])

  useEffect(() => {
    fetch(`/api/consejeria/booked-slots?doctor_slug=${doctor.slug}`)
      .then(r => r.ok ? r.json() : { booked: [] })
      .then((data: { booked: string[] }) => setBookedSlots(new Set(data.booked)))
      .catch(() => {})
  }, [doctor.slug])

  useEffect(() => {
    // is_first solo aplica a consejería (pago online); en consulta no se usa
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!modality || isConsulta(modality) || !phone || phone.length < 9) { setIsFirst(null); return }
    const timer = setTimeout(async () => {
      const res = await fetch('/api/consejeria/check-first', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ doctor_slug: doctor.slug, phone }),
      })
      setIsFirst(res.ok ? ((await res.json()) as { is_first: boolean }).is_first : true)
    }, 500)
    return () => clearTimeout(timer)
  }, [phone, modality, doctor.slug])

  async function submit() {
    if (!modality) return
    if (TURNSTILE_CLIENT_ENABLED && !turnstileToken) {
      setError('Completa la verificación anti-bot.')
      return
    }
    setLoading(true)
    setError(null)
    try {
      if (isConsulta(modality)) {
        const res = await fetch('/api/reservar/book', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            doctor_slug: doctor.slug,
            modality,
            slot_date: selectedDate ?? null,
            slot_time: selectedTime ?? null,
            patient_name: name,
            patient_phone: phone,
            patient_note: note || null,
            consent: autorizaDatos,
            visit_number: visita,
            convenio,
            turnstile_token: turnstileToken,
          }),
        })
        if (res.ok) {
          const cuerpo = (await res.json()) as { booking_id: string; pago?: unknown }
          if (cuerpo.pago) {
            setReservaPago(cuerpo.booking_id)
            // Si recarga o vuelve desde el historial, cae otra vez en sus QR.
            const vuelta = new URL(window.location.href)
            vuelta.searchParams.set('reserva', cuerpo.booking_id)
            window.history.replaceState(null, '', vuelta)
          }
          else setBookingId(cuerpo.booking_id)
        }
        else {
          const data = await res.json().catch(() => null) as { error?: string } | null
          setError(data?.error ?? 'Error al guardar la solicitud. Intenta de nuevo.')
          setTurnstileToken('')
          setTurnstileReset(prev => prev + 1)
        }
      } else {
        const res = await fetch('/api/consejeria/book', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            doctor_slug: doctor.slug,
            modality,
            slot_date: selectedDate ?? null,
            slot_time: selectedTime ?? null,
            patient_name: name,
            patient_phone: phone,
            patient_note: note || null,
            consent: autorizaDatos,
            is_first_session: isFirst ?? true,
            price_soles: price ?? 0,
            paid: true,
            payment_method: 'mercadopago',
            turnstile_token: turnstileToken,
          }),
        })
        if (res.ok) {
          const data = (await res.json()) as { booking_id: string; init_point?: string }
          if (data.init_point) { window.location.href = data.init_point; return }
          setBookingId(data.booking_id)
        } else {
          const err = await res.json().catch(() => null) as { error?: string } | null
          setError(err?.error ?? 'Error al guardar la reserva. Intenta de nuevo.')
          setTurnstileToken('')
          setTurnstileReset(prev => prev + 1)
        }
      }
    } catch {
      setError('No se pudo conectar. Revisa tu internet e intenta de nuevo.')
      setTurnstileToken('')
      setTurnstileReset(prev => prev + 1)
    } finally {
      setLoading(false)
    }
  }

  if (reservaPago) return <PagoReserva reservaId={reservaPago} />

  if (bookingId) {
    const waMsg = encodeURIComponent(
      `${t('Hola, solicité una cita.')}\n` +
      `Ref: ${bookingId.slice(0, 8)}\n` +
      `${t('Nombre')}: ${name}\n` +
      `${t('Modalidad')}: ${modality ? t(labelOf(modality)) : ''}\n` +
      (selectedDate ? `${t('Fecha')}: ${selectedDate} ${selectedTime ?? ''}\n` : '') +
      (note ? `${t('Motivo')}: ${note}` : '')
    )
    return (
      <div className="text-center py-16">
        <p className="text-brand text-5xl mb-6">✓</p>
        <h2 className="text-2xl font-light mb-2"><T>{"Solicitud registrada"}</T></h2>
        <p className="text-muted text-sm mb-8 max-w-sm mx-auto"><T>{"El médico confirmará tu cita y el precio por WhatsApp."}</T></p>
        <a
          href={`https://wa.me/${doctor.whatsapp}?text=${waMsg}`}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-brand text-black px-8 py-3 rounded font-mono text-sm hover:bg-brand-hover transition-colors"
        ><T>{"Enviar datos al médico →"}</T></a>
      </div>
    )
  }

  const slotOk = !modality || !needsSlot(modality) || (selectedDate !== null && selectedTime !== null)
  const showData = modality !== null && slotOk
  const canSubmit = showData && name.trim() !== '' && phone.trim() !== '' && autorizaDatos && (!TURNSTILE_CLIENT_ENABLED || turnstileToken)
  const submitLabel = modality && isConsulta(modality)
    ? (cobraAlReservar && modality !== 'domicilio' ? 'Reservar y pagar →' : 'Solicitar consulta →')
    : price !== null ? `${t('Pagar')} S/. ${price} →` : 'Solicitar →'

  return (
    <div className="space-y-10 max-w-2xl">
      {/* Paso 1: modalidad */}
      <div>
        <p className="text-xs font-mono uppercase tracking-widest text-brand mb-3"><T>{"1 · Modalidad"}</T></p>

        {consejeriaMods.length > 0 && (
          <>
            <p className="text-faint text-xs font-mono mb-2"><T>{"Consejería (apoyo, pago online)"}</T></p>
            <div className="space-y-2 mb-5">
              {consejeriaMods.map(m => (
                <button
                  key={m}
                  onClick={() => { setModality(m); setSelectedDate(null); setSelectedTime(null); setIsFirst(null) }}
                  className={`w-full text-left p-4 border rounded transition-colors focus-visible:border-brand ${
                    modality === m ? 'border-brand bg-brand/5' : 'border-subtle hover:border-white/30'
                  }`}
                >
                  <div className="flex justify-between items-center gap-4">
                    <div>
                      <p className="text-white text-sm"><T>{MODALITY_LABELS[m]}</T></p>
                      <p className="text-faint text-xs font-mono mt-0.5"><T>{MODALITY_DURATION[m]}</T></p>
                    </div>
                    <p className="text-gray-300 text-sm font-mono shrink-0">S/. {getPrice(m, false)}</p>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}

        <p className="text-faint text-xs font-mono mb-2">
          {cobraAlReservar ? <T>{"Consulta médica (pago al reservar)"}</T> : <T>{"Consulta médica (cobro al atender)"}</T>}
        </p>
        <div className="space-y-2">
          {CONSULTA_MODS.map(m => (
            <button
              key={m}
              onClick={() => { setModality(m); setSelectedDate(null); setSelectedTime(null); setIsFirst(null); setVisita(1) }}
              className={`w-full text-left p-4 border rounded transition-colors focus-visible:border-brand ${
                modality === m ? 'border-brand bg-brand/5' : 'border-subtle hover:border-white/30'
              }`}
            >
              <div className="flex justify-between items-center gap-4">
                <div>
                  <p className="text-white text-sm"><T>{CONSULTA_MODALITY_LABELS[m]}</T></p>
                  <p className="text-faint text-xs font-mono mt-0.5">
                    <T>{m === 'domicilio' ? 'según distancia' : 'primera consulta'}</T>
                  </p>
                </div>
                <p className="text-gray-300 text-sm font-mono shrink-0">
                  <T>{m === 'domicilio' ? 'desde ' : ''}</T>S/. {precioReferencia(m, convenio)}
                </p>
              </div>
            </button>
          ))}
        </div>

        {cobraAlReservar && modality && modality !== 'domicilio' && isConsulta(modality) && (
          <div className="mt-4">
            <p className="text-faint text-xs font-mono mb-2"><T>{"¿Qué consulta es con el doctor?"}</T></p>
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: Math.max(...Object.values(PRECIOS_CONSULTA[modality]).map(f => f.length)) }, (_, i) => i + 1).map((v, _, todas) => (
                <button key={v} onClick={() => setVisita(v)}
                  className={`px-3 py-1.5 text-xs font-mono rounded border transition-colors ${
                    visita === v ? 'border-brand bg-brand/5 text-white' : 'border-subtle text-faint hover:border-white/30'
                  }`}>
                  {t(v === todas.length ? ULTIMA_VISITA[v] : NOMBRE_VISITA[v])}
                  {` · S/. ${precioConsulta(modality, 'regular', v, false, convenio)}`}
                </button>
              ))}
            </div>
            <p className="text-faint text-xs mt-2"><T>{"Precios sin membresía; si eres miembro y entras con tu cuenta, se aplica tu tarifa."}</T></p>
            {/* La web no conoce el historial (vive en la app local): la visita la declara el paciente. */}
            <p className="text-faint text-xs mt-1"><T>{"El médico verifica tu historial; si no corresponde, te pedirá la diferencia antes de confirmar."}</T></p>
          </div>
        )}

        {doctor.slug === 'dr-jara' && (
          <p className="text-sm text-muted mt-4">
            {modality === 'presencial' ? <><T>{MEDICO.direccion}</T>{' '}<T>{MEDICO.presencialNota}</T></> : <T>{"Teleconsulta desde cualquier lugar del Perú."}</T>}
          </p>
        )}

        {doctor.slug === 'dr-vera' && modality === 'presencial' && (
          <p className="text-sm text-muted mt-4">
            <T>{"Atención presencial en Abancay, solo con cita programada. La dirección se da al coordinar la cita."}</T>
          </p>
        )}

        {/* La escalera completa cabía mal en una línea y en el móvil se cortaba:
            la tarjeta muestra un solo precio y el detalle vive aquí, plegado.
            Con convenio no aplica «la mitad cada vez»: se muestra su escalera. */}
        {aliado ? (
          <div className="mt-3 text-xs border border-brand/40 rounded p-3 space-y-1 text-muted">
            <p className="text-white"><T values={{ aliado: aliado.nombre }}>{"Precio por convenio con {aliado}"}</T></p>
            {CONSULTA_MODS.filter(m => m !== 'domicilio').map(m => (
              <p key={m}>
                <span className="text-white"><T>{CONSULTA_MODALITY_LABELS[m]}</T>:</span>{' '}
                <span className="font-mono">{escaleraReserva(m, locale, convenio)}</span>
              </p>
            ))}
          </div>
        ) : (
        <details className="mt-3 text-xs">
          <summary className="text-faint font-mono cursor-pointer hover:text-white"><T>{"¿Y si vuelvo? Cómo baja el precio"}</T></summary>
          <div className="mt-2 space-y-1 text-muted leading-relaxed">
            {CONSULTA_MODS.filter(m => m !== 'domicilio').map(m => (
              <p key={m}>
                <span className="text-white"><T>{CONSULTA_MODALITY_LABELS[m]}</T>:</span>{' '}
                <span className="font-mono">{escaleraReserva(m, locale)}</span>
              </p>
            ))}
            <p><T>{"Cada consulta de seguimiento cuesta menos que la anterior hasta llegar al precio más bajo, que se mantiene. Si pasan 90 días sin volver, la cuenta empieza otra vez. Estos son los precios sin membresía: los miembros pagan menos y, en la consulta virtual, no pagan desde la 5ª,"}</T>{' '}
              <Link href="/planes" className="underline hover:text-white"><T>{"ver planes"}</T></Link>.
            </p>
          </div>
        </details>
        )}
      </div>

      {/* Paso 2: horario (solo modalidades con slot) */}
      {modality && needsSlot(modality) && (
        <div>
          <p className="text-xs font-mono uppercase tracking-widest text-brand mb-3"><T>{"2 · Horario"}</T></p>
          <div className="space-y-5">
            {weekdays.map(day => (
              <div key={toISODate(day)}>
                <p className="text-xs text-faint font-mono mb-2 capitalize">{formatDate(day, locale)}</p>
                <div className="flex flex-wrap gap-2">
                  {SCHEDULE.map(time => {
                    const active = selectedDate === toISODate(day) && selectedTime === time
                    const taken = bookedSlots.has(`${toISODate(day)}T${time}`)
                    return (
                      <button
                        key={time}
                        disabled={taken}
                        onClick={() => { setSelectedDate(toISODate(day)); setSelectedTime(time) }}
                        className={`px-3 py-1.5 text-xs rounded font-mono transition-colors ${
                          taken ? 'bg-white/5 text-faint line-through cursor-not-allowed'
                            : active ? 'bg-brand text-black' : 'bg-white/5 text-gray-300 hover:bg-white/10'
                        }`}
                      >
                        {time}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Paso 3: datos */}
      {showData && (
        <div>
          <p className="text-xs font-mono uppercase tracking-widest text-brand mb-3"><T>{"3 · Tus datos"}</T></p>
          <div className="space-y-3">
            <div>
              <label htmlFor="ag-nombre" className="block text-xs text-muted mb-1 uppercase tracking-widest font-mono"><T>{"Nombre completo *"}</T></label>
              <input id="ag-nombre" type="text" value={name} onChange={e => setName(e.target.value)}
                className="w-full bg-white/5 border border-subtle rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-brand" />
            </div>
            <div>
              <label htmlFor="ag-tel" className="block text-xs text-muted mb-1 uppercase tracking-widest font-mono"><T>{"WhatsApp / Teléfono *"}</T></label>
              <input id="ag-tel" type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="9XXXXXXXX"
                className="w-full bg-white/5 border border-subtle rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-brand" />
            </div>
            <div>
              <label htmlFor="ag-motivo" className="block text-xs text-muted mb-1 uppercase tracking-widest font-mono"><T>{"Motivo (opcional)"}</T></label>
              <input id="ag-motivo" type="text" value={note} onChange={e => setNote(e.target.value)}
                className="w-full bg-white/5 border border-subtle rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-brand" />
            </div>
          </div>
        </div>
      )}

      {error && <p className="text-red-400 text-xs font-mono"><T>{error}</T></p>}

      {showData && (
        <>
          <label className="flex items-start gap-3 cursor-pointer">
            <input type="checkbox" checked={autorizaDatos} onChange={e => setAutorizaDatos(e.target.checked)} className="mt-0.5 accent-brand" />
            <span className="text-xs text-muted leading-relaxed">
              <T>{"Autorizo a EVIPro a tratar mis datos personales y de salud, incluido el motivo de consulta, para gestionar mi cita y atenderme. Leí los "}</T>
              <a href="/terminos" target="_blank" rel="noopener noreferrer" className="text-brand underline"><T>{"Términos y Condiciones"}</T></a>.
            </span>
          </label>

          <Turnstile
            action="agendar"
            resetSignal={turnstileReset}
            onVerify={setTurnstileToken}
          />

          <button
            disabled={!canSubmit || loading}
            onClick={submit}
            className="w-full py-2.5 bg-brand-deep hover:bg-brand-mid text-white text-sm rounded transition-colors disabled:opacity-40 font-mono"
          >
            <T>{loading ? 'Enviando...' : submitLabel}</T>
          </button>
        </>
      )}

      <p className="text-xs text-faint font-mono">
        {cobraAlReservar
          ? <T>{"Consulta médica: eliges tu turno, pagas por Yape o Plin y el médico confirma. A domicilio se coordina por WhatsApp."}</T>
          : <T>{"Consulta médica: es una solicitud, el médico confirma y cobra al atender. Consejería: se paga online al reservar."}</T>}
      </p>
    </div>
  )
}
