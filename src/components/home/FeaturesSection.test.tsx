// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'

// Testy Features (issue #100): treść 1:1 z content.json — headline,
// subheadline i trzy pozycje (icon/title/description) bez zmian.

const CONTENT = {
  features: {
    headline: 'What Makes Us Different',
    subheadline: 'Discover the unique features and innovations.',
    items: [
      {
        icon: 'Gamepad2',
        title: 'Innovative Games',
        description: 'From arcade adventures like School\'s Out! to coin-collecting challenges.',
      },
      {
        icon: 'Globe',
        title: 'Powerful Apps',
        description: 'Modern desktop and web applications with everyday usefulness.',
      },
      {
        icon: 'Zap',
        title: 'Cross-Platform',
        description: 'Web-based games on desktop and mobile, native desktop apps.',
      },
    ],
  },
}

describe('FeaturesSection — treść bez zmian (faza 3, issue #100)', () => {
  beforeEach(() => {
    vi.resetModules()
  })

  afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
  })

  async function renderFeatures(content = CONTENT) {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, json: async () => content }),
    )
    const { FeaturesSection } = await import('./FeaturesSection')
    return render(<FeaturesSection />)
  }

  it('renderuje nagłówek h2 z treści (headline)', async () => {
    await renderFeatures()

    const heading = await screen.findByRole('heading', { level: 2 })
    expect(heading).toHaveTextContent('What Makes Us Different')
  })

  it('renderuje wszystkie pozycje jako nagłówki h3 z opisami', async () => {
    await renderFeatures()

    expect(await screen.findByRole('heading', { level: 3, name: 'Innovative Games' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Powerful Apps' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Cross-Platform' })).toBeInTheDocument()
    expect(screen.getByText(/coin-collecting challenges/)).toBeInTheDocument()
  })

  it('nie renderuje nic, gdy sekcja nie ma pozycji', async () => {
    const empty = { features: { ...CONTENT.features, items: [] } }
    const { container } = await renderFeatures(empty)

    expect(container).toBeEmptyDOMElement()
  })
})
