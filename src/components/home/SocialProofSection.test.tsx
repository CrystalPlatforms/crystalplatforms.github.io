// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import { HashRouter } from 'react-router'

// Testy SocialProof jako paska faktów (issue #101): sekcja NIE renderuje już
// wymyślonych opinii ani ocen (LEGAL zakazuje fake reviews) — pokazuje fakty
// o studiu z content.json. CTA bez zmian („Explore All Products" → /products).

const CONTENT = {
  socialProof: {
    headline: 'CrystalPlatforms in Numbers',
    facts: [
      { icon: 'Gamepad2', value: '3', label: 'Web games' },
      { icon: 'Package', value: '6', label: 'Apps & tools' },
      { icon: 'Github', value: '10+', label: 'Open-source repos' },
    ],
    ctaText: 'Explore All Products',
    ctaLink: '/products',
    ctaIcon: 'PlayCircle',
  },
}

describe('SocialProof — pasek faktów zamiast opinii (issue #101)', () => {
  beforeEach(() => {
    vi.resetModules()
  })

  afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
  })

  async function renderSocialProof(content = CONTENT) {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, json: async () => content }),
    )
    const { SocialProofSection } = await import('./SocialProofSection')
    return render(
      <HashRouter>
        <SocialProofSection />
      </HashRouter>,
    )
  }

  it('renderuje nagłówek i wszystkie fakty (wartość + etykieta)', async () => {
    await renderSocialProof()

    const heading = await screen.findByRole('heading', { level: 2 })
    expect(heading).toHaveTextContent('CrystalPlatforms in Numbers')

    expect(screen.getByText('Web games')).toBeInTheDocument()
    expect(screen.getByText('Apps & tools')).toBeInTheDocument()
    expect(screen.getByText('Open-source repos')).toBeInTheDocument()
    expect(screen.getByText('3')).toBeInTheDocument()
    expect(screen.getByText('6')).toBeInTheDocument()
    expect(screen.getByText('10+')).toBeInTheDocument()
  })

  it('sekcja nie renderuje już żadnych anonimowych cytatów ani ocen', async () => {
    const { container } = await renderSocialProof({
      socialProof: {
        ...CONTENT.socialProof,
        // Próba podłożenia starego kształtu (opinie) — sekcja ma je zignorować:
        // nowy interfejs danych nie przewiduje pola items.
        ...({ items: [{ icon: 'ThumbsUp', quote: 'Totally fake review!', rating: 5 }] } as object),
      },
    })

    expect(await screen.findByText('Web games')).toBeInTheDocument()
    expect(screen.queryByText(/fake review/i)).toBeNull()
    expect(container.querySelectorAll('blockquote').length).toBe(0)
  })

  it('CTA „Explore All Products" prowadzi do #/products', async () => {
    await renderSocialProof()

    const cta = await screen.findByRole('link', { name: 'Explore All Products' })
    expect(cta).toHaveAttribute('href', '#/products')
  })

  it('zewnętrzny ctaLink renderuje się jako <a> z noopener w nowej karcie', async () => {
    const external = {
      socialProof: { ...CONTENT.socialProof, ctaLink: 'https://example.com/products' },
    }
    await renderSocialProof(external)

    const cta = await screen.findByRole('link', { name: 'Explore All Products' })
    expect(cta).toHaveAttribute('href', 'https://example.com/products')
    expect(cta).toHaveAttribute('target', '_blank')
    expect(cta.getAttribute('rel')).toContain('noopener')
  })
})
