import { describe, it, expect } from 'vitest'
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import content from '../public/content.json'

// Neon guard — Faza 12 redesignu Creu (issue #109). Chroni przed regresją po:
//  1. fizycznym usunięciu helperów „game/neon" (src/utils/game-effects.ts),
//  2. usunięciu martwych keyframes i cieni z tailwind.config.js i index.css,
//  3. decyzji ownera o braku anonimowych (niepodpisanych) cytatów w opiniach.
//
// ZAŁOŻENIA GUARDU:
// - skanujemy ŹRÓDŁA (src/**, tailwind.config.js, index.html), NIE treści
//   z content.json — słowo „neon" w opisach gier (np. „neon-lit track",
//   „neon pillars") to treść świata gry, nie styl, i jest dozwolone;
// - pilnowane są tokeny: identyfikatory helperów, klasy utilities
//   (animate-*, shadow-neon, text-shadow-neon), deklaracje usuniętych
//   keyframes w configu oraz sam moduł game-effects;
// - celowo NIE skanujemy tests/ — sam guard musi wymieniać zakazane nazwy;
// - opinie (reviews/testimonials) mogą kiedyś wrócić do content.json —
//   guard wymaga wtedy podpisu (author/name/source) przy każdym cytacie;
//   dopóki ich nie ma, asercja jest vacuous i pilnuje tylko przyszłości.

const readFile = (name: string) => readFileSync(name, 'utf-8')

// Rekursywnie zbiera ścieżki plików w katalogu (konwencja jak w rebrand.guard).
function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((entry) => {
    const full = join(dir, entry)
    return statSync(full).isDirectory() ? walk(full) : [full]
  })
}

const srcFiles = walk('src').filter((file) => /\.(t|j)sx?$|\.css$/.test(file))
const scanFiles = [...srcFiles, 'tailwind.config.js', 'index.html']

// Tokeny ery „game/neon": identyfikatory helperów z usuniętego
// src/utils/game-effects.ts oraz klasy utilities, które produkowały.
const NEON_TOKENS: Array<[RegExp, string]> = [
  [/game-effects/, 'moduł src/utils/game-effects.ts'],
  [
    /neonText|glitchText|pixelBorder|gameButton|pixelCard|cyberpunkCard|energyField/,
    'helper game-effects',
  ],
  [
    /pulseAnimation|glowAnimation|shineAnimation|floatAnimation|pixelateAnimation/,
    'helper animacji game-effects',
  ],
  [/shadow-neon|text-shadow-neon/, 'klasa cienia neon'],
  [
    /animate-(glow|glitch|scanline|pixelate|rainbowScroll|shine|energyPulse|cyberpunkGlow)\b/,
    'klasa animacji neon',
  ],
]

// Deklaracje usuniętych keyframes/animation/cieni w tailwind.config.js.
// Forma deklaracji (klucz + { lub ') celowo nie łapie komentarzy-dokumentacji.
const REMOVED_KEYFRAME_DECL =
  /(?:^|\n)\s*(glitch|scanline|pixelate|glow|rainbowScroll|energyPulse|cyberpunkGlow|neon|neon-hover)\s*:\s*[{']/

// Usunięte keyframes w index.css (floating + rainbowScroll — faza 12).
const REMOVED_CSS_KEYFRAMES = /@keyframes\s+(floating|rainbowScroll)\b|\.animate-floating\b/

describe('Neon guard — zero neonu w źródłach (Faza 12, issue #109)', () => {
  it('src/utils/game-effects.ts nie istnieje (helpery usunięte fizycznie)', () => {
    expect(existsSync('src/utils/game-effects.ts')).toBe(false)
  })

  it('żaden plik źródłowy nie importuje ani nie używa helperów game-effects', () => {
    const offenders: string[] = []
    for (const file of scanFiles) {
      const text = readFile(file)
      for (const [pattern, label] of NEON_TOKENS) {
        if (pattern.test(text)) {
          offenders.push(`${file} — ${label}`)
        }
      }
    }
    expect(offenders).toEqual([])
  })

  it('tailwind.config.js nie deklaruje usuniętych keyframes ani neonowych cieni', () => {
    const config = readFile('tailwind.config.js')
    const match = REMOVED_KEYFRAME_DECL.exec(config)
    expect(match?.[0] ?? null).toBeNull()
  })

  it('index.css nie zawiera usuniętych keyframes (floating, rainbowScroll)', () => {
    const css = readFile('src/index.css')
    expect(REMOVED_CSS_KEYFRAMES.test(css)).toBe(false)
  })

  it('ścieżki produkcyjne nie zawierają console.log', () => {
    const offenders: string[] = []
    for (const file of scanFiles) {
      const lines = readFile(file).split('\n')
      lines.forEach((line, index) => {
        if (/console\.log\(/.test(line)) {
          offenders.push(`${file}:${index + 1} ${line.trim()}`)
        }
      })
    }
    expect(offenders).toEqual([])
  })
})

// Guard opinii: każdy cytat w danych (content.json) musi mieć podpis.
// Cytatem jest obiekt z polem quote/review/testimonial (string) albo element
// tablicy reviews*/testimonials* z niepustym polem text. Podpis to niepusty
// author/name/source. Brak opinii w danych = guard czysty (vacuous).
function collectUnsignedQuotes(
  node: unknown,
  path: string,
  parentKey: string,
  out: string[],
): void {
  if (Array.isArray(node)) {
    node.forEach((item, i) => collectUnsignedQuotes(item, `${path}[${i}]`, parentKey, out))
    return
  }
  if (node && typeof node === 'object') {
    const obj = node as Record<string, unknown>
    const quoteField = (['quote', 'review', 'testimonial'] as const).find(
      (key) => typeof obj[key] === 'string' && (obj[key] as string).trim().length > 0,
    )
    const isReviewItem =
      /review|testimonial/i.test(parentKey) &&
      typeof obj.text === 'string' &&
      obj.text.trim().length > 0

    if (quoteField || isReviewItem) {
      const signed = (['author', 'name', 'source'] as const).some(
        (key) => typeof obj[key] === 'string' && (obj[key] as string).trim().length > 0,
      )
      if (!signed) {
        out.push(path || '(root)')
      }
    }
    for (const [key, value] of Object.entries(obj)) {
      collectUnsignedQuotes(value, path ? `${path}.${key}` : key, key, out)
    }
  }
}

describe('Neon guard — opinie bez anonimowych cytatów (issue #109)', () => {
  it('content.json nie zawiera cytatów bez podpisu (author/name/source)', () => {
    const unsigned: string[] = []
    collectUnsignedQuotes(content, '', '', unsigned)
    expect(unsigned).toEqual([])
  })
})
