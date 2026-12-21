// @vitest-environment node
import { describe, expect, it, vi } from 'vitest'
import manifest from '@/private/frasco/manifest.json'
import { NOINDEX_ROUTES } from '@/lib/seo'
vi.mock('@/lib/locale-server',()=>({getLocale:async()=> 'es', getUrlLocale: async () => null}))
import { GET } from '@/app/frasco/visor/[...asset]/route'
const request = (asset:string[])=>GET(new Request(`http://localhost/frasco/visor/${asset.join('/')}`),{params:Promise.resolve({asset})})

describe('visor público del frasco',()=>{
  it('sirve el visor completo sin sesión',async()=>{
    const result = await request(['index.html'])
    expect(result.status).toBe(200)
    expect(result.headers.get('cache-control')).toBe('private, no-store')
    expect(result.headers.get('content-security-policy')).toContain("frame-ancestors 'self'")
    expect(result.headers.get('content-security-policy')).toContain("'sha256-")
    expect(result.headers.get('x-content-type-options')).toBe('nosniff')
    const html = await result.text()
    expect(html).toContain('data-part="thc"')
    expect(html).toContain('id="composition-controls"')
    expect(html).not.toContain('data-cbd-only')
    for(const key of [['assets','thc.json'],['assets','thc-reference.svg'],['assets','cbd.json']])expect((await request(key)).status,key.join('/')).toBe(200)
  })
  it('ya no hay variante solo CBD',()=>{
    expect(Object.keys(manifest.files).filter(file=>file.startsWith('cbd'))).toEqual([])
  })
  it('rechaza archivos fuera de la lista y traversal',async()=>{
    for(const file of [['..','.env'],['assets','..','index.html'],['manifest.json'],['assets','other.json']])expect((await request(file)).status).toBe(404)
  })
  it('/frasco no se indexa',()=>{
    expect(NOINDEX_ROUTES).toContain('/frasco/:path*')
  })
})

it('todos los recursos del paquete coinciden con su manifiesto',async()=>{
  const { createHash } = await import('node:crypto')
  for(const [file,entry] of Object.entries(manifest.files)) {
    const response = await request(file.split('/'))
    expect(response.status,file).toBe(200)
    expect(response.headers.get('content-type')).toBe(entry.type)
    expect(createHash('sha256').update(new Uint8Array(await response.arrayBuffer())).digest('hex')).toBe(entry.sha256)
  }
  const html = await (await request(['index.html'])).text()
  const importMap = html.match(/<script type="importmap">([^<]*)<\/script>/)![1]
  expect(createHash('sha256').update(importMap).digest('base64')).toBe(manifest.importMapHash)
})

it('sirve los dibujos hechos con datos de PubChem, fijados por versión',async()=>{
  const { createHash } = await import('node:crypto')
  for(const [name,hash] of Object.entries({
    cbd:'fbadaede292dbb8649ce810417c05669d06666092a6a4ff1d6545a51982ca212',
    thc:'e99635f54cd9fc15eecc3787a21e201c8e97d2c34082fd8785c2adb75a6274b6',
  })) {
    const response=await request(['assets',`${name}-reference.svg`])
    expect(createHash('sha256').update(new Uint8Array(await response.arrayBuffer())).digest('hex')).toBe(hash)
  }
  const html=await (await request(['index.html'])).text()
  expect(html).toContain('pubchem.ncbi.nlm.nih.gov/compound/644019')
  expect(html).toContain('pubchem.ncbi.nlm.nih.gov/compound/16078')
  expect(html).not.toMatch(/wikipedia|wikimedia/i)
})
