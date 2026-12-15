// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import userEvent from '@testing-library/user-event'

// Testy FAQ (issue #101): dwupoziomowy Accordion — kategorie rozwijane, w nich
// pytania z odpowiedziami; wiele sekcji może być otwartych jednocześnie.
// Treść 1:1 z content.json.

const CONTENT = {
  faq: {
    headline: 'Frequently Asked Questions',
    categories: [
      {
        name: 'Entertainment',
        items: [
          {
            question: 'What types of games does CrystalPlatforms create?',
            answer: 'We create a variety of web-based games.',
          },
          {
            question: 'Are your games suitable for all ages?',
            answer: 'Most of our games are family-friendly.',
          },
        ],
      },
      {
        name: 'About',
        items: [
          {
            question: 'What is CrystalPlatforms?',
            answer: 'A game development company focused on innovation.',
          },
        ],
      },
    ],
  },
}

describe('FAQSection — akordeon kategorii i pytań (issue #101)', () => {
  beforeEach(() => {
    vi.resetModules()
  })

  afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
  })

  async function renderFaq(content: object = CONTENT) {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, json: async () => content }),
    )
    const { FAQSection } = await import('./FAQSection')
    return render(<FAQSection />)
  }

  it('renderuje nagłówek i przyciski wszystkich kategorii', async () => {
    await renderFaq()

    const heading = await screen.findByRole('heading', { level: 2 })
    expect(heading).toHaveTextContent('Frequently Asked Questions')

    expect(screen.getByRole('button', { name: 'Entertainment' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'About' })).toBeInTheDocument()
  })

  it('rozwinięcie kategorii pokazuje pytania, a kliknięcie pytania pokazuje odpowiedź', async () => {
    const user = userEvent.setup()
    await renderFaq()

    await user.click(await screen.findByRole('button', { name: 'Entertainment' }))

    const question = screen.getByRole('button', {
      name: 'What types of games does CrystalPlatforms create?',
    })
    await user.click(question)

    expect(await screen.findByText('We create a variety of web-based games.')).toBeInTheDocument()
  })

  it('kategorie mogą być otwarte jednocześnie (type=multiple)', async () => {
    const user = userEvent.setup()
    await renderFaq()

    await user.click(await screen.findByRole('button', { name: 'Entertainment' }))
    await user.click(screen.getByRole('button', { name: 'About' }))

    expect(
      await screen.findByRole('button', {
        name: 'What types of games does CrystalPlatforms create?',
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'What is CrystalPlatforms?' }),
    ).toBeInTheDocument()
  })

  it('stary płaski format (items bez categories) dalej działa', async () => {
    const user = userEvent.setup()
    const flat = {
      faq: {
        headline: 'FAQ',
        items: [{ question: 'Flat question?', answer: 'Flat answer.' }],
      },
    }
    await renderFaq(flat)

    const question = await screen.findByRole('button', { name: 'Flat question?' })
    await user.click(question)

    expect(await screen.findByText('Flat answer.')).toBeInTheDocument()
  })
})
