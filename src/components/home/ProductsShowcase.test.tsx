// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, cleanup, within } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import { HashRouter } from 'react-router'

// Testy Products Showcase (issue #100 + decyzje ownera 2026-12-15): karty
// produktów linkują do TYCH SAMYCH tras co przed fazą (HashRouter: hrefy #/…),
// a pas obrazu (CardMedia) ma sztywną wysokość — miejsce pod obraz jest
// zarezerwowane zanim obraz dojdzie (zero przesunięcia układu).
// Showcase pokazuje narzędzia (umux / klepai / ADM-CLI) + kafelek See More;
// gry i ExSize usunięte z kafelków decyzją ownera (strony i trasy zostają).

const CONTENT = {
  productsShowcase: {
    headline: 'Our Products',
    items: [
      {
        icon: 'Globe',
        imageUrl: '/images/umux-preview.png',
        title: 'umux',
        buttonText: 'Learn More',
        buttonLink: '/products/umux',
      },
      {
        icon: 'Package',
        imageUrl: '/images/klepai-preview.png',
        title: 'klepai',
        buttonText: 'Learn More',
        buttonLink: '/products/klepai',
      },
      {
        icon: 'Zap',
        imageUrl: '/images/adm-preview.png',
        title: 'ADM-CLI',
        buttonText: 'Learn More',
        buttonLink: '/products/adm-cli',
      },
      {
        icon: 'Star',
        title: 'See More',
        buttonText: 'See More',
        buttonLink: '/products',
      },
    ],
  },
}

describe('ProductsShowcase — cele linków i zarezerwowane wymiary obrazów (issue #100)', () => {
  beforeEach(() => {
    vi.resetModules()
  })

  afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
  })

  async function renderShowcase(content = CONTENT) {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, json: async () => content }),
    )
    const { ProductsShowcase } = await import('./ProductsShowcase')
    return render(
      <HashRouter>
        <ProductsShowcase />
      </HashRouter>,
    )
  }

  it('każda karta linkuje do tej samej trasy co przed fazą', async () => {
    await renderShowcase()

    await screen.findByRole('heading', { name: 'umux' })
    const links = screen.getAllByRole('link')
    const hrefs = links.map((link) => link.getAttribute('href'))
    expect(hrefs).toContain('#/products/umux')
    expect(hrefs).toContain('#/products/klepai')
    expect(hrefs).toContain('#/products/adm-cli')
    expect(hrefs).toContain('#/products')
  })

  it('obrazy mają zarezerwowane wymiary — pas media ze sztywną wysokością (zero CLS)', async () => {
    await renderShowcase()

    const mediaBands = await screen.findAllByAltText('umux')
    const band = mediaBands[0].closest('.creu-card__media') as HTMLElement | null
    expect(band).not.toBeNull()
    // Sztywna wysokość pasa rezerwuje miejsce niezależnie od dojścia obrazu.
    expect(band!.style.height).toBe('180px')
    expect(band!.querySelector('img')).not.toBeNull()
  })

  it('produkt bez podglądu dostaje ikonę w tym samym zarezerwowanym pasie (kafelek See More)', async () => {
    await renderShowcase()

    const heading = await screen.findByRole('heading', { level: 3, name: 'See More' })
    const band = heading.closest('.creu-card')
    expect(band!.querySelector('.creu-card__media')).not.toBeNull()
    expect(band!.querySelector('.creu-card__media img')).toBeNull()
    expect(within(band as HTMLElement).getByRole('link', { name: 'See More' })).toHaveAttribute(
      'href',
      '#/products',
    )
  })

  it('zewnętrzny buttonLink renderuje się jako <a> z noopener w nowej karcie', async () => {
    const external = {
      productsShowcase: {
        headline: 'Our Products',
        items: [
          {
            icon: 'Star',
            title: 'See More',
            buttonText: 'See More',
            buttonLink: 'https://example.com/app',
          },
        ],
      },
    }
    await renderShowcase(external)

    const link = await screen.findByRole('link', { name: 'See More' })
    expect(link).toHaveAttribute('href', 'https://example.com/app')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link.getAttribute('rel')).toContain('noopener')
  })
})
