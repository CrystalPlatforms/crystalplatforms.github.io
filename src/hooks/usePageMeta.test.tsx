// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { render, cleanup } from '@testing-library/react'
import { usePageMeta, DEFAULT_PAGE_TITLE, DEFAULT_PAGE_DESCRIPTION } from './usePageMeta'

// Meta per trasa (faza 10 redesignu — issue #107): zmiana argumentów hooka
// aktualizuje <title> i meta description, argumenty puste → wartości domyślne,
// a po opuszczeniu strony nie zostają ślady po poprzedniej trasie (zero
// wycieków między trasami — cleanup przywraca stan z index.html).

// Stan „index.html": statyczny tytuł i meta description przed uruchomieniem SPA.
function seedDocumentHead(): void {
  document.title = DEFAULT_PAGE_TITLE
  let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
  if (!meta) {
    meta = document.createElement('meta')
    meta.setAttribute('name', 'description')
    document.head.appendChild(meta)
  }
  meta.setAttribute('content', DEFAULT_PAGE_DESCRIPTION)
}

// Sondka — hook wymaga komponentu; strona przekazuje swoje argumenty 1:1.
function MetaProbe({ topic, description }: { topic?: string; description?: string }) {
  usePageMeta(topic, description)
  return null
}

const getMeta = () =>
  document.querySelector<HTMLMetaElement>('meta[name="description"]')?.getAttribute('content') ?? null

beforeEach(seedDocumentHead)
afterEach(cleanup)

describe('usePageMeta (faza 10 — issue #107)', () => {
  it('ustawia <title> i meta description z argumentów (konwencja „<temat> | CrystalPlatforms")', () => {
    render(<MetaProbe topic="Our Products" description="Opis strony produktowej." />)

    expect(document.title).toBe('Our Products | CrystalPlatforms')
    expect(getMeta()).toBe('Opis strony produktowej.')
  })

  it('argumenty puste → wartości domyślne (tytuł marki i opis domyślny)', () => {
    render(<MetaProbe />)

    expect(document.title).toBe(DEFAULT_PAGE_TITLE)
    expect(getMeta()).toBe(DEFAULT_PAGE_DESCRIPTION)
  })

  it('zmiana argumentów aktualizuje <title> i meta description w tej samej trasie', () => {
    const { rerender } = render(<MetaProbe topic="Privacy Policy" description="Opis privacy." />)

    expect(document.title).toBe('Privacy Policy | CrystalPlatforms')
    expect(getMeta()).toBe('Opis privacy.')

    rerender(<MetaProbe topic="Terms of Service" description="Opis terms." />)

    expect(document.title).toBe('Terms of Service | CrystalPlatforms')
    expect(getMeta()).toBe('Opis terms.')
  })

  it('dane strony dochodzą dopóty, póki są undefined — domyślne nie zostają zablokowane', () => {
    // PlayGame najpierw renderuje się bez danych gry (content.json w locie),
    // potem z danymi — hook ma wtedy przejść z domyślnych na dedykowane.
    const { rerender } = render(<MetaProbe />)
    expect(document.title).toBe(DEFAULT_PAGE_TITLE)

    rerender(<MetaProbe topic="Coin Collector — Play Free Online" />)
    expect(document.title).toBe('Coin Collector — Play Free Online | CrystalPlatforms')
    expect(getMeta()).toBe(DEFAULT_PAGE_DESCRIPTION)
  })

  it('odmontowanie nie zostawia śladów — <title> i opis wracają do stanu z index.html', () => {
    const { unmount } = render(
      <MetaProbe topic="Privacy Policy — How We Handle Your Data" description="Opis privacy." />,
    )
    expect(document.title).toBe('Privacy Policy — How We Handle Your Data | CrystalPlatforms')

    unmount()

    expect(document.title).toBe(DEFAULT_PAGE_TITLE)
    expect(getMeta()).toBe(DEFAULT_PAGE_DESCRIPTION)
  })
})
