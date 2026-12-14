import type { NextConfig } from "next";
import { NOINDEX_ROUTES } from './lib/seo';
import { CSP } from './lib/csp';

const nextConfig: NextConfig = {
  // Direcciones impresas en las tarjetas (QR y NFC): no quitar. Temporales (307)
  // para poder cambiar el destino sin reimprimir.
  async redirects() {
    return [
      { source: '/jara', destination: '/medicos/dr-jara', permanent: false },
      { source: '/vera', destination: '/medicos/dr-vera', permanent: false },
      // Llamas y piezas que duran todo el año: lo que abre se cambia en /admin/qr, sin tocar código.
      { source: '/guia', destination: '/q/guia', permanent: false },
      // Pulsera: el QR y el chip NFC abren lo mismo; el origen solo cuenta visitas, no identifica a nadie.
      { source: '/pulsera', destination: '/ayuda?utm_source=pulsera&utm_medium=qr', permanent: false },
      { source: '/pulsera-nfc', destination: '/ayuda?utm_source=pulsera&utm_medium=nfc', permanent: false },
      { source: '/mochila', destination: '/ayuda?utm_source=mochila&utm_medium=qr', permanent: false },
    ];
  },
  async headers() {
    return [
      // SAMEORIGIN y no DENY: el visor del frasco se muestra en un iframe del mismo sitio.
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Content-Security-Policy', value: CSP },
        ],
      },
      ...NOINDEX_ROUTES.map(source => ({
        source,
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      })),
    ];
  },
  outputFileTracingIncludes: {
    '/frasco/visor/*': ['./private/frasco/**/*'],
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'bfcyzdrxnjkfeplcxyxv.supabase.co' },
    ],
  },
};

export default nextConfig;
