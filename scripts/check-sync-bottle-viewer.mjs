import assert from 'node:assert/strict'
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { test } from 'node:test'
import { pathToFileURL } from 'node:url'

test('sincroniza los dibujos de PubChem y genera el visor en ambos idiomas', async () => {
  const temp = mkdtempSync(path.join(tmpdir(), 'evipro-visor-'))
  const platform = path.join(temp, 'evipro-platform')
  try {
    mkdirSync(path.join(platform, 'scripts'), { recursive: true })
    cpSync('scripts/sync-bottle-viewer.mjs', path.join(platform, 'scripts/sync-bottle-viewer.mjs'))
    cpSync('../prototypes/cannavital-3d', path.join(temp, 'prototypes/cannavital-3d'), { recursive: true })
    symlinkSync(path.resolve('node_modules'), path.join(platform, 'node_modules'), 'dir')
    cpSync('public/moleculas', path.join(platform, 'public/moleculas'), { recursive: true })
    await import(pathToFileURL(path.join(platform, 'scripts/sync-bottle-viewer.mjs')).href)
    for (const kind of ['cbd', 'thc']) {
      assert.deepEqual(readFileSync(path.join(platform, `public/moleculas/${kind}.png`)),
        readFileSync(path.join(temp, `prototypes/cannavital-3d/assets/pubchem/${kind}.png`)))
    }
    const english = readFileSync(path.join(platform, 'private/frasco/index-en.html'), 'utf8')
    assert.match(english, /their atoms are connected differently/)
    assert.match(english, /CBD does not cause the same intoxication, although it can cause drowsiness/)
    assert.match(english, /Effects source: CDC/)
  } finally {
    rmSync(temp, { recursive: true, force: true })
  }
})
