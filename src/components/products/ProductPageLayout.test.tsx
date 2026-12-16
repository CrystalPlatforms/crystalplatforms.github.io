// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import { HashRouter } from 'react-router'
import { IconBox, IconTrophy } from '@tabler/icons-react'
import { ProductPageLayout, ProductSection, type ProductPageLayoutProps } from './ProductPageLayout'

// Test renderowania wspólnego layoutu produktowego (issue #103; układ po
// przebudowie 2026-12-16 — asymetryczny hero + sekcje z indeksami).
// Założenia zakodowane w testach:
//  - Wejście: logotyp (logo albo para logoDark/logoLight — przełączana
//    klasami logo-theme-* z data-theme; awaryjnie ikona Tabler) + title +
//    tagline + opcjonalne cta lub heroPanel (EgraTor) + sekcje jako children.
//  - href zaczynający się od „/" → link wewnętrzny react-router (HashRouter:
//    href #/…); każdy inny → <a target="_blank" rel="noopener noreferrer">.
//  - Zawsze dokładnie jeden <h1> (nazwa produktu); nagłówek panelu akcji to <h2>.
//  - Logotypy są dekoracyjne (alt="", aria-hidden) — nazwę czyta h1.
//  - Bez `cta` i `heroPanel` layout renderuje samą lewą kolumnę hero, sekcje
//    działają jak zwykle.
//  - ProductSection: nagłówek h2 + opcjonalny indeks jako aria-hidden.
//  - Poza zakresem: wygląd (screenshoty HITL) i logika stron (logika pozostaje
//    w plikach stron).

const baseProps = {
  icon: IconTrophy,
  title: 'Test Product',
  tagline: 'A tagline for the test product.',
}

function renderLayout(props: Partial<ProductPageLayoutProps> = {}) {
  return render(
    <HashRouter>
      <ProductPageLayout {...baseProps} {...props}>
        <ProductSection index="01" title="First section">
          <p>Section body</p>
        </ProductSection>
      </ProductPageLayout>
    </HashRouter>,
  )
}

afterEach(cleanup)

describe('ProductPageLayout — szkielet strony produktowej (issue #103)', () => {
  it('renderuje dokładnie jeden h1 z nazwą produktu, tagline i ikonę nagłówka', () => {
    renderLayout()

    const headings = screen.getAllByRole('heading', { level: 1 })
    expect(headings).toHaveLength(1)
    expect(headings[0]).toHaveTextContent('Test Product')
    expect(screen.getByText('A tagline for the test product.')).toBeInTheDocument()
    // Ikona nagłówka jest dekoracyjna (aria-hidden), ale obecna w chipie.
    expect(document.querySelector('main svg')).not.toBeNull()
  })

  it('renderuje panel akcji: nagłówek h2, opis i przycisk zewnętrzny w nowej karcie z noopener', () => {
    renderLayout({
      cta: {
        heading: 'Download the thing',
        description: 'Grab it while it is hot.',
        actions: [{ label: 'Get it', href: 'https://example.com/app', icon: IconBox }],
      },
    })

    expect(screen.getByRole('heading', { level: 2, name: 'Download the thing' })).toBeInTheDocument()
    expect(screen.getByText('Grab it while it is hot.')).toBeInTheDocument()

    const link = screen.getByRole('link', { name: 'Get it' })
    expect(link).toHaveAttribute('href', 'https://example.com/app')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link.getAttribute('rel')).toContain('noopener')
    expect(link.className).toContain('creu-button--accent')
  })

  it('href wewnętrzny („/…") renderuje się jako link react-router z hrefem #/…', () => {
    renderLayout({
      cta: {
        heading: 'Open the app',
        actions: [{ label: 'Open', href: '/products', variant: 'bordered' }],
      },
    })

    const link = screen.getByRole('link', { name: 'Open' })
    expect(link).toHaveAttribute('href', '#/products')
    expect(link.className).toContain('creu-button--bordered')
  })

  it('renderuje dopisek (footnote) pod przyciskami panelu akcji', () => {
    renderLayout({
      cta: {
        heading: 'Download',
        actions: [{ label: 'Get it', href: 'https://example.com/app' }],
        footnote: <p>Builds are unsigned.</p>,
      },
    })

    expect(screen.getByText('Builds are unsigned.')).toBeInTheDocument()
  })

  it('renderuje sekcje (children) pod hero', () => {
    renderLayout({
      cta: {
        heading: 'Download',
        actions: [{ label: 'Get it', href: 'https://example.com/app' }],
      },
    })

    expect(screen.getByRole('heading', { name: 'First section' })).toBeInTheDocument()
    expect(screen.getByText('Section body')).toBeInTheDocument()
  })

  it('ProductSection renderuje indeks jako aria-hidden (dekoracyjny)', () => {
    renderLayout()

    const index = screen.getByText('01')
    expect(index).toHaveAttribute('aria-hidden', 'true')
  })

  it('logotyp jednolity: img przed nazwą bez tła, dekoracyjny, zastępuje ikonę', () => {
    renderLayout({
      logo: '/images/logos/test-logo.png',
      icon: undefined,
    })

    const img = screen.getByAltText('') // jedyne img na stronie — logotyp
    expect(img).toHaveAttribute('src', '/images/logos/test-logo.png')
    expect(img).toHaveAttribute('aria-hidden', 'true')
    // Nazwa produktu jest w h1 — logotyp jej nie dubluje.
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })

  it('para logoDark/logoLight: dwa dekoracyjne img z klasami logo-theme-*', () => {
    renderLayout({
      logoDark: '/images/logos/test-dark.png',
      logoLight: '/images/logos/test-light.png',
      icon: undefined,
    })

    const imgs = screen.getAllByAltText('')
    expect(imgs.map((img) => img.getAttribute('src'))).toEqual([
      '/images/logos/test-dark.png',
      '/images/logos/test-light.png',
    ])
    expect(imgs[0]).toHaveClass('logo-theme-dark')
    expect(imgs[1]).toHaveClass('logo-theme-light')
  })

  it('logotyp zastępuje awaryjną ikonę Tabler (brak ikony w nagłówku, gdy logo podane)', () => {
    renderLayout({
      logo: '/images/logos/test-logo.png',
    })

    // W headerze hero nie ma ikony Tabler — jest tylko logotyp.
    // (svg gdziekolwiek indziej, np. strzałka „Back to Products", jest ok.)
    expect(document.querySelector('header svg')).toBeNull()
    expect(screen.getByAltText('')).toHaveAttribute('src', '/images/logos/test-logo.png')
  })

  it('bez cta i heroPanel: brak panelu akcji, sekcje renderują się normalnie', () => {
    renderLayout()

    // Panel akcji nie istnieje — jedyny nagłówek h2 pochodzi z ProductSection.
    const h2s = screen.getAllByRole('heading', { level: 2 })
    expect(h2s).toHaveLength(1)
    expect(h2s[0]).toHaveTextContent('First section')
    expect(screen.queryByText('Get it')).not.toBeInTheDocument()
  })

  it('heroPanel zastępuje panel akcji (ścieżka EgraTor — dynamiczny panel)', () => {
    renderLayout({
      cta: {
        heading: 'Never rendered',
        actions: [{ label: 'Get it', href: 'https://example.com/app' }],
      },
      heroPanel: <div>Custom download panel</div>,
    })

    expect(screen.getByText('Custom download panel')).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Never rendered' })).not.toBeInTheDocument()
    expect(screen.queryByText('Get it')).not.toBeInTheDocument()
  })

  it('Back to Products: zawsze na stronie, uniwersalna wysokość 48px, napis bez powiększania', () => {
    renderLayout({
      cta: {
        heading: 'Download',
        actions: [{ label: 'Get it', href: 'https://example.com/app' }],
      },
    })

    const back = screen.getByRole('link', { name: /Back to Products/ })
    expect(back).toHaveAttribute('href', '#/products')
    expect(back.className).toContain('creu-button--bordered')
    // Uniwersalna wysokość 48px (jak przyciski akcji).
    expect(back.className).toContain('h-12')
    // Tekst bez skalowania (brak text-lg/text-xl/2xl na przyciskach).
    const action = screen.getByRole('link', { name: 'Get it' })
    expect(back.className).not.toMatch(/text-(lg|xl|2xl)/)
    expect(action.className).not.toMatch(/text-(lg|xl|2xl)/)
    expect(action.className).toContain('h-12')
  })
})
