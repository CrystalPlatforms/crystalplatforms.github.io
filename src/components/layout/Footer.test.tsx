// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import { HashRouter } from 'react-router'

// Testy Footer (issue #101): stopka w Creu zawiera DZIAŁAJĄCE linki Privacy
// i Terms (kolumna Legal z treści), cele linków bez zmian, ikony social media
// zewnętrzne z noopener.

const CONTENT = {
  footer: {
    columns: [
      {
        title: 'Company',
        links: [
          { text: 'About Us', url: '/about' },
          { text: 'Contact', url: '/contact' },
        ],
      },
      {
        title: 'Games',
        links: [
          { text: "School's Out!", url: '/schools-out' },
          { text: 'See More', url: '/products' },
        ],
      },
      {
        title: 'Apps',
        links: [
          { text: 'ExSize', url: '/products/exsize' },
          { text: 'See More', url: '/products' },
        ],
      },
      {
        title: 'Legal',
        links: [
          { text: 'Privacy Policy', url: '/privacy' },
          { text: 'Terms of Service', url: '/terms' },
        ],
      },
    ],
    socialMedia: [
      { icon: 'Twitter', url: 'https://x.com/CrystalStudio02' },
      { icon: 'Github', url: 'https://github.com/CrystalPlatforms' },
    ],
    copyright: 'CrystalPlatforms.',
    copyrightLink: 'https://crystal-studio.dev',
    copyrightReserve: 'All rights reserved',
  },
}

describe('Footer — linki Privacy/Terms i cele linków (issue #101)', () => {
  beforeEach(() => {
    vi.resetModules()
  })

  afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
  })

  async function renderFooter(content = CONTENT) {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, json: async () => content }),
    )
    const { Footer } = await import('./Footer')
    return render(
      <HashRouter>
        <Footer />
      </HashRouter>,
    )
  }

  it('stopka zawiera działające linki Privacy Policy (#/privacy) i Terms of Service (#/terms)', async () => {
    await renderFooter()

    const privacy = await screen.findByRole('link', { name: 'Privacy Policy' })
    expect(privacy).toHaveAttribute('href', '#/privacy')

    const terms = screen.getByRole('link', { name: 'Terms of Service' })
    expect(terms).toHaveAttribute('href', '#/terms')
  })

  it('pozostałe kolumny linkują jak przed fazą (About Us, Contact, School\'s Out!)', async () => {
    await renderFooter()

    expect(await screen.findByRole('link', { name: 'About Us' })).toHaveAttribute('href', '#/about')
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '#/contact')
    expect(screen.getByRole('link', { name: "School's Out!" })).toHaveAttribute(
      'href',
      '#/schools-out',
    )
  })

  it('kolumny Games i Apps pokazują pierwszy produkt i link See More do /products', async () => {
    await renderFooter()

    expect(await screen.findByRole('link', { name: "School's Out!" })).toHaveAttribute(
      'href',
      '#/schools-out',
    )
    expect(screen.getByRole('link', { name: 'ExSize' })).toHaveAttribute(
      'href',
      '#/products/exsize',
    )
    // See More jest w obu kolumnach i zawsze prowadzi do #/products.
    const seeMore = screen.getAllByRole('link', { name: 'See More' })
    expect(seeMore).toHaveLength(2)
    expect(seeMore.every((link) => link.getAttribute('href') === '#/products')).toBe(true)
  })

  it('ikony social media są zewnętrzne z noopener i mają dostępną nazwę', async () => {
    await renderFooter()

    const github = await screen.findByRole('link', { name: 'Github' })
    expect(github).toHaveAttribute('href', 'https://github.com/CrystalPlatforms')
    expect(github).toHaveAttribute('target', '_blank')
    expect(github.getAttribute('rel')).toContain('noopener')

    const x = screen.getByRole('link', { name: 'Twitter' })
    expect(x).toHaveAttribute('href', 'https://x.com/CrystalStudio02')
  })

  it('copyright linkuje do domeny z treści', async () => {
    await renderFooter()

    const copyright = await screen.findByRole('link', { name: 'CrystalPlatforms.' })
    expect(copyright).toHaveAttribute('href', 'https://crystal-studio.dev')
    expect(copyright.closest('p')).toHaveTextContent('All rights reserved')
  })
})
