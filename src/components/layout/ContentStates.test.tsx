// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import userEvent from '@testing-library/user-event'

// Stany ładowania treści (issue #98, faza 1 — komponent B′ z PRD #97):
// dopóki content.json się pobiera, widoczny jest skeleton w kształcie układu
// (aria-busy), a po porażce — przyjazny błąd z działającym „Try again".
// Test idzie przez publiczny interfejs aplikacji: renderujemy <App />.

const CONTENT = {
  header: {
    icon: 'Gem',
    text: 'CrystalPlatforms',
    navItems: [{ text: 'Home', link: '/' }],
  },
  hero: {
    headline: 'Welcome to',
    headlineAccent: 'CrystalPlatforms',
    subheadline: '',
    ctaText: 'Explore Products',
    ctaLink: '/products',
    backgroundSvg: '',
  },
}

type FetchResponse = { ok: boolean; json: () => Promise<unknown> }

describe('Stany ładowania treści (App)', () => {
  beforeEach(() => {
    vi.resetModules()
    window.localStorage.clear()
    document.documentElement.removeAttribute('data-theme')
  })

  afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
  })

  it(
    'opóźniony fetch pokazuje skeleton z aria-busy, a po sukcesie — treść strony',
    async () => {
      let resolveFetch!: (value: FetchResponse) => void
      vi.stubGlobal(
        'fetch',
        vi.fn(() => new Promise<FetchResponse>((res) => { resolveFetch = res })),
      )
      const { default: App } = await import('../../App')
      render(<App />)

      // Skeleton zastępuje pustkę dopóki treści nie ma.
      const skeleton = screen.getByRole('status')
      expect(skeleton).toHaveAttribute('aria-busy', 'true')

      // Treść przychodzi — skeleton znika, strona renderuje Hero.
      resolveFetch({ ok: true, json: async () => CONTENT })
      const heading = await screen.findByRole('heading', { level: 1 }, { timeout: 10000 })
      expect(heading).toHaveTextContent('CrystalPlatforms')
      expect(screen.queryByRole('status')).toBeNull()
      expect(screen.queryByRole('alert')).toBeNull()
    },
    // Lokalne jsdom (Node 26) bywa bardzo wolne przy pełnym renderze App.
    20000,
  )

  it('nieudany fetch pokazuje przyjazny błąd z działającym retry', async () => {
    const fetchMock = vi
      .fn<() => Promise<FetchResponse>>()
      .mockRejectedValueOnce(new Error('network down'))
      .mockResolvedValueOnce({ ok: true, json: async () => CONTENT })
    vi.stubGlobal('fetch', fetchMock)
    const { default: App } = await import('../../App')
    render(<App />)

    const alert = await screen.findByRole('alert')
    expect(alert).toHaveTextContent(/couldn'?t load the content/i)

    // „Try again" pobiera treść ponownie — tym razem skutecznie.
    await userEvent.setup().click(screen.getByRole('button', { name: /try again/i }))
    const heading = await screen.findByRole('heading', { level: 1 })
    expect(heading).toHaveTextContent('CrystalPlatforms')
    expect(screen.queryByRole('alert')).toBeNull()
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('odpowiedź z błędem HTTP również prowadzi do przyjaznego błędu', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: false, json: async () => ({}) }),
    )
    const { default: App } = await import('../../App')
    render(<App />)

    const alert = await screen.findByRole('alert')
    expect(screen.getByRole('button', { name: /try again/i })).toBeDefined()
    expect(alert).toHaveTextContent(/couldn'?t load the content/i)
  })
})
