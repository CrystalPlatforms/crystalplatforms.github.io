import { describe, it, expect } from 'vitest'
import { readFileSync, existsSync } from 'node:fs'

// Theme bootstrap guard — issue #98 (faza 1, zero FOUC).
// Motyw ma być nakładany PRZED pierwszym malowaniem: inline skrypt w index.html
// czyta klucz creu-theme i ustawia data-theme na korzeniu dokumentu. Test
// pilnuje, że skrypt jest w źródle ORAZ że przeżył build (dist/index.html).

const KEY = 'creu-theme'
const SIGNALS = [KEY, 'data-theme', 'prefers-color-scheme'] as const

function readOrThrow(name: string): string {
  if (!existsSync(name)) {
    throw new Error(`${name} nie istnieje — najpierw uruchom yarn build`)
  }
  return readFileSync(name, 'utf-8')
}

describe('Theme bootstrap — inline skrypt motywu', () => {
  it('źródłowy index.html zawiera bootstrap motywu (klucz creu-theme + data-theme)', () => {
    const html = readFileSync('index.html', 'utf-8')
    for (const signal of SIGNALS) {
      expect(html).toContain(signal)
    }
    // Skrypt ma być inline (nie zewnętrzny plik) — uruchamia się przed malowaniem.
    expect(html).toMatch(/<script>\s*\/\/ Creu theme bootstrap/)
    // Domyślny motyw dark jest też zaszyty w atrybucie startowym.
    expect(html).toContain('data-theme="dark"')
  })

  it('zbudowany dist/index.html nadal zawiera bootstrap (grep po yarn build)', () => {
    const html = readOrThrow('dist/index.html')
    for (const signal of SIGNALS) {
      expect(html).toContain(signal)
    }
    expect(html).toContain(`localStorage.getItem('${KEY}')`)
    // Anti-flash: tło html ustawione zanim dojdzie CSS bundle.
    expect(html).toContain('background: #121212')
  })
})
