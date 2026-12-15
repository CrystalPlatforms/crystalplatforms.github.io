// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import { HashRouter } from 'react-router'

// Testy GoodBuy (issue #101 + decyzje ownera 2026-12-15): zamykające CTA
// strony głównej — gwiazdki, nagłówek i trzy przyciski produktowe z treści
// (Download umux / Download Klepai / Install ADM). Podtytuł i cytat usunięte
// decyzją ownera i nie są renderowane.

const CONTENT = {
  goodBuy: {
    rating: 5,
    headline: 'Ready to Start Your Journey?',
    ctas: [
      { text: 'Download umux', link: '/products/umux' },
      { text: 'Download Klepai', link: '/products/klepai' },
      { text: 'Install ADM', link: '/products/adm-cli' },
    ],
  },
}

describe('GoodBuySection — trzy przyciski produktowe (decyzje ownera)', () => {
  beforeEach(() => {
    vi.resetModules()
  })

  afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
  })

  async function renderGoodBuy(content: object = CONTENT) {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, json: async () => content }),
    )
    const { GoodBuySection } = await import('./GoodBuySection')
    return render(
      <HashRouter>
        <GoodBuySection />
      </HashRouter>,
    )
  }

  it('renderuje nagłówek h2 z treści', async () => {
    await renderGoodBuy()

    const heading = await screen.findByRole('heading', { level: 2 })
    expect(heading).toHaveTextContent('Ready to Start Your Journey?')
  })

  it('renderuje trzy przyciski produktowe w kolejności z treści', async () => {
    await renderGoodBuy()

    const umux = await screen.findByRole('link', { name: 'Download umux' })
    expect(umux).toHaveAttribute('href', '#/products/umux')

    expect(screen.getByRole('link', { name: 'Download Klepai' })).toHaveAttribute(
      'href',
      '#/products/klepai',
    )
    expect(screen.getByRole('link', { name: 'Install ADM' })).toHaveAttribute(
      'href',
      '#/products/adm-cli',
    )
  })

  it('nie renderuje już podtytułu ani cytatu (usunięte decyzją ownera)', async () => {
    const { container } = await renderGoodBuy()

    expect(await screen.findByRole('link', { name: 'Download umux' })).toBeInTheDocument()
    expect(container.textContent).not.toContain('Join our community')
    expect(container.textContent).not.toContain('brings innovation and fun together')
  })

  it('zewnętrzny link z ctas renderuje się jako <a> z noopener w nowej karcie', async () => {
    const external = {
      goodBuy: {
        ...CONTENT.goodBuy,
        ctas: [{ text: 'Download umux', link: 'https://example.com/umux' }],
      },
    }
    await renderGoodBuy(external)

    const cta = await screen.findByRole('link', { name: 'Download umux' })
    expect(cta).toHaveAttribute('href', 'https://example.com/umux')
    expect(cta).toHaveAttribute('target', '_blank')
    expect(cta.getAttribute('rel')).toContain('noopener')
  })
})
