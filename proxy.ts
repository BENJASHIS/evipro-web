import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'
import { BOTTLE_PATH, memberReturnPath } from './lib/member-return'
import { EN_PATHS, URL_LOCALE_HEADER } from './lib/seo'
import { LOCALE_COOKIE } from './lib/i18n'

/** /en/consulta-cannabis-medicinal sirve la misma página en inglés, con su propia
 *  dirección para Google. Recuerda el inglés para las páginas siguientes. */
function versionEnIngles(request: NextRequest) {
  const destino = request.nextUrl.pathname.slice(3)
  if (!EN_PATHS.includes(destino)) return null
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set(URL_LOCALE_HEADER, 'en')
  const url = request.nextUrl.clone()
  url.pathname = destino
  const response = NextResponse.rewrite(url, { request: { headers: requestHeaders } })
  response.cookies.set(LOCALE_COOKIE, 'en', {
    httpOnly: true, sameSite: 'lax', secure: request.nextUrl.protocol === 'https:',
    path: '/', maxAge: 60 * 60 * 24 * 365,
  })
  return response
}

/** La dirección en español de una página con versión /en/ siempre se ve en español,
 *  aunque la cookie recuerde el inglés, y desde ahí recuerda el español (como /en/ el inglés). */
function versionEnEspanol(request: NextRequest) {
  if (!EN_PATHS.includes(request.nextUrl.pathname)) return null
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set(URL_LOCALE_HEADER, 'es')
  const response = NextResponse.next({ request: { headers: requestHeaders } })
  response.cookies.set(LOCALE_COOKIE, 'es', {
    httpOnly: true, sameSite: 'lax', secure: request.nextUrl.protocol === 'https:',
    path: '/', maxAge: 60 * 60 * 24 * 365,
  })
  return response
}

export async function proxy(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith('/en/')) {
    return versionEnIngles(request) ?? NextResponse.next()
  }
  const enEspanol = versionEnEspanol(request)
  if (enEspanol) return enEspanol

  let supabaseResponse = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return request.cookies.getAll() },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          )
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const { data: { user } } = await supabase.auth.getUser()
  const { pathname } = request.nextUrl

  if (pathname.startsWith('/miembros') || pathname.startsWith('/admin')) {
    if (!user) {
      const login = new URL('/login', request.url)
      if (pathname === BOTTLE_PATH) login.searchParams.set('next',BOTTLE_PATH)
      return NextResponse.redirect(login)
    }
  }

  if (pathname.startsWith('/admin')) {
    const ADMIN_EMAILS = ['drecs2003@gmail.com', 'consulta@evipro.pe']
    if (!user || !ADMIN_EMAILS.includes(user.email ?? '')) {
      return NextResponse.redirect(new URL('/miembros', request.url))
    }
  }

  if ((pathname === '/login' || pathname === '/registro') && user) {
    const destination = memberReturnPath(request.nextUrl.searchParams.get('next'))
    return NextResponse.redirect(new URL(destination, request.url))
  }

  return supabaseResponse
}

export const config = {
  // Las direcciones en español de EN_PATHS (lib/seo.ts) van una por una: el matcher no acepta variables.
  matcher: ['/miembros/:path*', '/admin/:path*', '/login', '/registro', '/en/:path*',
    '/consulta-cannabis-medicinal', '/altura', '/dudas-del-viajero', '/ia-en-salud'],
}
