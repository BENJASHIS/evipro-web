'use server'
import { createServiceClient } from '@/lib/supabase-server'
import { requireAdmin } from '@/lib/admin-guard'
import { computePeriodEnd } from '@/lib/billing'
import { COUNSELING_BOOKING_CALENDAR_COLUMNS } from '@/lib/db-columns'
import { confirmarEvento } from '@/lib/google-calendar'
import { esDestinoQr, slugQr } from '@/lib/qr'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

// Cada server action llama a requireAdmin (lib/admin-guard.ts): no heredan el gate del layout.

export async function activateSubscription(formData: FormData) {
  await requireAdmin()
  const id = formData.get('id') as string
  const nombre = (formData.get('nombre') as string) || 'Suscriptor'
  const supabase = createServiceClient()
  const { data: subRow } = await supabase
    .from('subscriptions')
    .select('membership_plans(period)')
    .eq('id', id)
    .single()
  const planRow = (Array.isArray(subRow?.membership_plans) ? subRow?.membership_plans[0] : subRow?.membership_plans) as { period: import('@/lib/types').PlanPeriod } | null
  const now = new Date()
  const periodEnd = computePeriodEnd(planRow?.period ?? 'mensual', now)
  const { error } = await supabase
    .from('subscriptions')
    .update({
      status: 'active',
      started_at: now.toISOString(),
      period_start: now.toISOString(),
      period_end: periodEnd.toISOString(),
    })
    .eq('id', id)
  if (error) throw new Error(`No se pudo activar: ${error.message}`)
  revalidatePath('/admin')
  redirect(`/admin?ok=${encodeURIComponent(nombre)}`)
}

export async function dismissSubscription(formData: FormData) {
  await requireAdmin()
  const id = formData.get('id') as string
  const nombre = (formData.get('nombre') as string) || 'Suscriptor'
  const supabase = createServiceClient()
  const { error } = await supabase
    .from('subscriptions')
    .update({ status: 'cancelled' })
    .eq('id', id)
  if (error) throw new Error(`No se pudo descartar: ${error.message}`)
  revalidatePath('/admin')
  redirect(`/admin?dismissed=${encodeURIComponent(nombre)}`)
}

export async function confirmBooking(formData: FormData) {
  await requireAdmin()
  const id = formData.get('id') as string
  const supabase = createServiceClient()
  const { data: reserva } = await supabase
    .from('counseling_bookings')
    .update({ confirmed_at: new Date().toISOString() })
    .eq('id', id)
    // Una reserva cancelada no se confirma aquí: revivir su evento dejaría en el
    // calendario una cita que no existe (el portal del médico sí la reactiva).
    .is('cancelled_at', null)
    .select(COUNSELING_BOOKING_CALENDAR_COLUMNS)
    .maybeSingle()
  if (reserva) await confirmarEvento(reserva).catch(() => {})
  revalidatePath('/admin/consejeria')
}

const ESTADOS_PROPUESTA = ['nueva', 'contestada', 'archivada'] as const

export async function cambiarEstadoPropuesta(formData: FormData) {
  await requireAdmin()
  const id = formData.get('id') as string
  const status = formData.get('status') as string
  if (!ESTADOS_PROPUESTA.includes(status as typeof ESTADOS_PROPUESTA[number])) {
    throw new Error('Estado invalido')
  }
  const { error } = await createServiceClient()
    .from('partnership_proposals')
    .update({ status })
    .eq('id', id)
  if (error) throw new Error(`No se pudo actualizar: ${error.message}`)
  revalidatePath('/admin/propuestas')
}


const ESTADOS_FARMACIA = ['pending', 'coordinated', 'shipped', 'delivered'] as const

/** Avanza una solicitud de farmacia y guarda el número de guía de Shalom.
 *
 *  La guía es un código del courier, no un dato clínico: se teclea aquí y el
 *  paciente lo ve para rastrear en la web de Shalom. No hay integración con
 *  terceros a propósito — no sale ningún dato del paciente hacia afuera. */
export async function actualizarSolicitudFarmacia(formData: FormData) {
  await requireAdmin()
  const id = formData.get('id') as string
  const status = formData.get('status') as string
  const guia = ((formData.get('tracking_info') as string) || '').trim()

  if (!ESTADOS_FARMACIA.includes(status as typeof ESTADOS_FARMACIA[number])) {
    throw new Error('Estado invalido')
  }
  if (guia.length > 60) throw new Error('Numero de guia demasiado largo')

  const { error } = await createServiceClient()
    .from('pharmacy_requests')
    .update({
      status,
      tracking_info: guia || null,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
  if (error) throw new Error(`No se pudo actualizar: ${error.message}`)
  revalidatePath('/admin')
}

/** Cambia qué página abre un QR ya impreso. Solo páginas de la lista: nunca una dirección externa. */
export async function cambiarQr(formData: FormData) {
  await requireAdmin()
  const slug = formData.get('slug') as string
  const destination = formData.get('destination')
  if (!esDestinoQr(destination)) throw new Error('Destino invalido')
  const { data, error } = await createServiceClient()
    .from('qr_links')
    .update({ destination, updated_at: new Date().toISOString() })
    .eq('slug', slug)
    .select('name')
    .maybeSingle()
  if (error || !data) throw new Error(`No se pudo cambiar el QR: ${error?.message ?? 'no existe'}`)
  revalidatePath('/admin/qr')
  redirect(`/admin/qr?ok=${encodeURIComponent(data.name)}`)
}

export async function crearQr(formData: FormData) {
  await requireAdmin()
  const name = ((formData.get('name') as string) || '').trim().slice(0, 60)
  const slug = slugQr(name)
  const destination = formData.get('destination')
  if (!esDestinoQr(destination)) throw new Error('Destino invalido')
  if (slug.length < 3) redirect(`/admin/qr?error=${encodeURIComponent('Escribe un nombre de al menos 3 letras.')}`)
  const { error } = await createServiceClient().from('qr_links').insert({ slug, name, destination })
  if (error) {
    const aviso = error.code === '23505'
      ? `Ya existe evipro.pe/q/${slug}. Usa otro nombre.`
      : 'No se pudo crear el QR. Vuelve a intentarlo.'
    redirect(`/admin/qr?error=${encodeURIComponent(aviso)}`)
  }
  revalidatePath('/admin/qr')
  redirect(`/admin/qr?ok=${encodeURIComponent(`${name} (evipro.pe/q/${slug})`)}`)
}
