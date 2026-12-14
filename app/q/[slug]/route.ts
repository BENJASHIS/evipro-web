import { createServiceClient } from '@/lib/supabase-server'
import { SLUG_QR, abreQr } from '@/lib/qr'

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug.toLowerCase()
  const valido = SLUG_QR.test(slug)
  let guardado: string | null = null
  if (valido) {
    try {
      const { data, error } = await createServiceClient()
        .from('qr_links').select('destination').eq('slug', slug)
        .abortSignal(AbortSignal.timeout(2500)) // quien escanea no espera a una base caída
        .maybeSingle()
      if (error) throw error
      guardado = data?.destination ?? null
    } catch (e) {
      console.error('QR sin destino guardado:', slug, e)
    }
  }
  // utm cuenta visitas por pieza o por local; no identifica a nadie.
  const origen = valido ? `?${new URLSearchParams({ utm_source: slug, utm_medium: 'qr' })}` : ''
  return new Response(null, {
    status: 307,
    headers: { Location: abreQr(slug, guardado) + origen, 'Cache-Control': 'no-store' },
  })
}
