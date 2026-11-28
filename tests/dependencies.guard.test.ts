import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'

// Dependencies guard — issue #90 „security: 20 alertów Dependabot".
// Chroni przed wróceniem znanych podatnych wersji do yarn.lock:
// dla każdej linii major, w której było podatństwo, każda kopia pakietu
// w lockfile musi być w wersji co najmniej pierwszej naprawionej.

// Założenia (stan na implementację #90):
// - Format wejścia: yarn.lock v1 (yarn classic). Nagłówek wpisu to
//   `nazwa@zakres[, nazwa@zakres]:` bez wcięcia, wiersz niżej `version "x.y.z"`.
// - Wersja to major.minor.patch z opcjonalnym sufiksem (np. `-rc.1`).
//   Sufiksu nie porównujemy po wartości: wersja z sufiksem jest starsza
//   od tego samego numeru bez sufiksu.
// - Strażnik sprawdza tylko linie major wpisane do PATCHED. Pakiet, którego
//   nie ma w lockfile, przechodzi: nie ma czego sprawdzać.
// - Nie testujemy: nowych advisory (test nie łączy się z rejestrem npm),
//   poprawności builda na nowych wersjach (to yarn test / lint / build)
//   i zniknięcia alertów na GitHubie (to weryfikacja po pushu).

const lockfile = readFileSync('yarn.lock', 'utf-8')

type LockfileEntry = { name: string; version: string }

// Wyciąga z treści yarn.lock po jednym wpisie (nazwa + wersja) na pakiet.
function readLockfile(text: string): LockfileEntry[] {
  const entries: LockfileEntry[] = []
  let header = ''
  for (const line of text.split('\n')) {
    // Nagłówek wpisu zaczyna się bez wcięcia i nie jest komentarzem.
    if (/^[^ #]/.test(line)) header = line
    const version = line.match(/^ {2}version "(.+)"$/)
    if (version) {
      // Klucz może łączyć kilka zakresów jednego pakietu: nazwa jest w pierwszym.
      const key = header.replace(/^"/, '').split(/", "|, /)[0]
      entries.push({ name: key.slice(0, key.lastIndexOf('@')), version: version[1] })
    }
  }
  return entries
}

// Wszystkie wpisy aktualnego yarn.lock, czytane raz na starcie pliku.
const lockfileEntries = readLockfile(lockfile)

// Czy wersja jest co najmniej równa pierwszej naprawionej (progowi).
function isAtLeast(version: string, floor: string): boolean {
  const [release, suffix] = version.split('-')
  const current = release.split('.').map(Number)
  const minimum = floor.split('.').map(Number)
  for (let i = 0; i < 3; i += 1) {
    if (current[i] !== minimum[i]) return current[i] > minimum[i]
  }
  // Ten sam numer wydania: wersja z sufiksem (np. `-rc.1`) jest starsza.
  return suffix === undefined
}

describe('Dependencies guard — odczyt yarn.lock', () => {
  it('zwraca wpis dla każdego pakietu, który ma w lockfile sekcję resolved', () => {
    const resolvedLines = (lockfile.match(/^ {2}resolved /gm) ?? []).length

    expect(readLockfile(lockfile)).toHaveLength(resolvedLines)
  })

  it('rozpoznaje nazwę pakietu scoped w kluczu w cudzysłowie (@vitest/mocker)', () => {
    expect(readLockfile(lockfile).map((entry) => entry.name)).toContain('@vitest/mocker')
  })

  it('rozpoznaje nazwę w kluczu łączącym kilka zakresów (postcss-selector-parser@^6.1.1, ^6.1.2)', () => {
    expect(readLockfile(lockfile).map((entry) => entry.name)).toContain(
      'postcss-selector-parser',
    )
  })
})

describe('Dependencies guard — porównywanie wersji', () => {
  it('wersja równa pierwszej naprawionej jest akceptowana', () => {
    expect(isAtLeast('4.3.2', '4.3.2')).toBe(true)
  })

  it('dwucyfrowy numer patcha jest większy od jednocyfrowego (4.1.12 wobec 4.1.9)', () => {
    expect(isAtLeast('4.1.12', '4.1.9')).toBe(true)
  })

  it('wersja starsza niż pierwsza naprawiona jest odrzucana', () => {
    expect(isAtLeast('4.3.1', '4.3.2')).toBe(false)
  })

  it('wersja z sufiksem przy tym samym numerze (4.3.2-rc.1) jest starsza od wydania', () => {
    expect(isAtLeast('4.3.2-rc.1', '4.3.2')).toBe(false)
  })

  it('wersja z sufiksem, ale z wyższym numerem (4.3.2-rc.1 wobec 4.3.1), jest nowsza', () => {
    expect(isAtLeast('4.3.2-rc.1', '4.3.1')).toBe(true)
  })
})

// Linie major z znanym podatństwem (issue #90, #93) i ich pierwsza naprawiona wersja.
const PATCHED = [
  // GHSA-5p4m-2wfm-xmqj, GHSA-2883-xcg3-v3hh
  { name: 'js-yaml', line: 4, patched: '4.3.2' },
  // GHSA-2v37-7h3g-55p8
  { name: 'nanoid', line: 3, patched: '3.3.18' },
  // GHSA-68fv-2mgg-jv7q
  { name: 'source-map-js', line: 1, patched: '1.2.2' },
  // GHSA-rj75-hqrm-r3gf
  { name: 'postcss-selector-parser', line: 6, patched: '6.1.5' },
  // GHSA-q2hr-2g5m-vwhr (dwie linie major)
  { name: 'brace-expansion', line: 1, patched: '1.1.21' },
  { name: 'brace-expansion', line: 5, patched: '5.0.12' },
  // GHSA-82fw-gwwq-j7x9, GHSA-qxg6-89mg-rqv8
  { name: 'vitest', line: 4, patched: '4.1.11' },
  { name: '@vitest/mocker', line: 4, patched: '4.1.12' },
  // GHSA-587h-7wmj-h5pm i 4 kolejne (dwie linie major)
  { name: 'vite', line: 6, patched: '6.4.4' },
  { name: 'vite', line: 8, patched: '8.1.6' },
  // GHSA-g3hv-75wg-m249 (issue #93): podatne >= 7.0.0, < 11.0.1, więc w linii 10
  // nie ma wersji naprawionej. Każda kopia minimatch 10.x w lockfile to regresja.
  { name: 'minimatch', line: 10, patched: '11.0.1' },
]

for (const { name, line, patched } of PATCHED) {
  describe(`Dependencies guard — ${name} w linii ${line}.x`, () => {
    it(`każda kopia w yarn.lock ma co najmniej wersję ${patched}`, () => {
      const outdated = lockfileEntries
        .filter((entry) => entry.name === name && entry.version.startsWith(`${line}.`))
        .filter((entry) => !isAtLeast(entry.version, patched))
        .map((entry) => entry.version)

      expect(outdated, `podatne wersje ${name} w yarn.lock`).toEqual([])
    })
  })
}
