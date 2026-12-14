import { createServerSupabaseClient } from '@/lib/supabase-server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import Marca from '@/app/components/ui/Marca'
import { hasUnread } from '@/lib/messages'
import { isAdminUser } from '@/lib/auth'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!isAdminUser(user)) redirect('/miembros')

  const { data: convs } = await supabase
    .from('conversations')
    .select('last_message_at, last_sender_role, member_last_read_at, admin_last_read_at')
  const unreadThreads = (convs ?? []).filter(c => hasUnread(c, 'admin')).length

  const { count: propuestasNuevas } = await supabase
    .from('partnership_proposals')
    .select('id', { count: 'exact', head: true })
    .eq('status', 'nueva')

  const links = [
    { href: '/admin', label: 'Panel' },
    { href: '/admin/contenido', label: 'Contenido' },
    { href: '/admin/mensajes', label: 'Mensajes' },
    { href: '/admin/propuestas', label: 'Propuestas' },
    { href: '/admin/consejeria', label: 'Consejería' },
    { href: '/admin/guia-frasco', label: 'Guía frasco' },
    { href: '/admin/qr', label: 'QR' },
  ]

  return (
    <div className="min-h-screen bg-ink text-white">
      <nav className="border-b border-subtle px-6 py-4 flex items-center justify-between">
        <Marca sufijo="Admin" />
        <div className="flex items-center gap-6 flex-wrap">
          {links.map(link => (
            <Link key={link.href} href={link.href}
              className="relative text-xs font-mono uppercase tracking-widest text-muted hover:text-white transition-colors">
              {link.label}
              {link.href === '/admin/mensajes' && unreadThreads > 0 && (
                <span className="absolute -top-2 -right-3 min-w-[1rem] h-4 px-1 rounded-full bg-brand text-[10px] text-white flex items-center justify-center">
                  {unreadThreads}
                </span>
              )}
              {link.href === '/admin/propuestas' && (propuestasNuevas ?? 0) > 0 && (
                <span className="absolute -top-2 -right-3 min-w-[1rem] h-4 px-1 rounded-full bg-brand text-[10px] text-white flex items-center justify-center">
                  {propuestasNuevas}
                </span>
              )}
            </Link>
          ))}
        </div>
      </nav>
      <main className="p-8">{children}</main>
    </div>
  )
}
