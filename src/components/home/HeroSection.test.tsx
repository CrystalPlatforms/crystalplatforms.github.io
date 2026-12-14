// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import { HashRouter } from 'react-router'

// Testy Hero pilota (issue #99): treść pochodzi 1:1 z content.json, a CTA
// prowadzą dokładnie tam samo jak przed fazą — „Explore Products" na /products,
// „Contact" na /contact (HashRouter: hrefy #/…).

const CONTENT = {
  hero: {
    headline: 'Welcome to',
    headlineAccent: 'CrystalPlatforms',
    subheadline: 'Innovative games and cutting-edge apps.',
    ctaText: 'Explore Products',
    ctaLink: '/products',
    backgroundSvg: '',
  },
}

describe('HeroSection — treść i cele CTA (bez zmian wobec stanu sprzed fazy)', () => {
  beforeEach(() => {
    // Świeży store treści na każdy test (inaczej dane z poprzedniego fetcha
    // przykrywają mock bieżącego testu).
    vi.resetModules()
  })

  afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
  })

  it('renderuje nagłówek h1 z obu linii treści (headline + headlineAccent)', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, json: async () => CONTENT }),
    )
    const { HeroSection } = await import('./HeroSection')
    render(
      <HashRouter>
        <HeroSection />
      </HashRouter>,
    )

    const heading = await screen.findByRole('heading', { level: 1 })
    expect(heading).toHaveTextContent('Welcome to')
    expect(heading).toHaveTextContent('CrystalPlatforms')
  })

  it('główne CTA „Explore Products" prowadzi do #/products', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, json: async () => CONTENT }),
    )
    const { HeroSection } = await import('./HeroSection')
    render(
      <HashRouter>
        <HeroSection />
      </HashRouter>,
    )

    const cta = await screen.findByRole('link', { name: 'Explore Products' })
    expect(cta).toHaveAttribute('href', '#/products')
  })

  it('drugie CTA „Contact" prowadzi do #/contact', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, json: async () => CONTENT }),
    )
    const { HeroSection } = await import('./HeroSection')
    render(
      <HashRouter>
        <HeroSection />
      </HashRouter>,
    )

    const contact = await screen.findByRole('link', { name: 'Contact' })
    expect(contact).toHaveAttribute('href', '#/contact')
  })

  it('zewnętrzny ctaLink renderuje się jako <a> z noopener w nowej karcie', async () => {
    const external = {
      ...CONTENT,
      hero: { ...CONTENT.hero, ctaLink: 'https://example.com/app' },
    }
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, json: async () => external }),
    )
    const { HeroSection } = await import('./HeroSection')
    render(
      <HashRouter>
        <HeroSection />
      </HashRouter>,
    )

    const cta = await screen.findByRole('link', { name: 'Explore Products' })
    expect(cta).toHaveAttribute('href', 'https://example.com/app')
    expect(cta).toHaveAttribute('target', '_blank')
    expect(cta.getAttribute('rel')).toContain('noopener')
  })
})
