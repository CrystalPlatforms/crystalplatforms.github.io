// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, cleanup, waitFor } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import userEvent from '@testing-library/user-event'
import { HashRouter } from 'react-router'

// Testy nagłówka pilota (issue #99, faza 2) na fundamentach motywu z fazy 1
// (issue #98): przełącznik motywu zmienia atrybut na korzeniu dokumentu, wybór
// jest trwały (localStorage), obsługiwany z klawiatury (Tab/Enter) i ma nazwę
// dostępną. Nawigacja prowadzi dokładnie tam samo jak wcześniej.

const CONTENT = {
  header: {
    icon: 'Gem',
    text: 'CrystalPlatforms',
    navItems: [
      { text: 'Home', link: '/' },
      { text: 'Products', link: '/products' },
      { text: 'GitHub', link: 'https://github.com/CrystalPlatforms' },
      { text: 'Contact', link: '/contact' },
    ],
  },
}

function mockFetchOnce() {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({ ok: true, json: async () => CONTENT }),
  )
}

async function renderHeader() {
  const { Header } = await import('./Header')
  render(
    <HashRouter>
      <Header />
    </HashRouter>,
  )
  // Treść nagłówka renderuje się dopiero po załadowaniu content.json.
  await screen.findByRole('link', { name: 'CrystalPlatforms' })
}

/**
 * Przycisk motywu z nagłówka desktopowego. Drawer Creu (menu mobilne)
 * renderuje swój przełącznik w DOM także w stanie zamkniętym, więc
 * getAllByRole znajduje duplikat — bierzemy pierwszy w kolejności DOM.
 */
function themeToggle(): HTMLElement {
  return screen.getAllByRole('button', { name: /Theme:/ })[0]
}

/** Deterministyczny systemowy schemat kolorów (jsdom zwraca light domyślnie). */
function stubSystemScheme(scheme: 'dark' | 'light') {
  vi.stubGlobal(
    'matchMedia',
    vi.fn().mockImplementation((query: string) => ({
      matches: scheme === 'light' && query === '(prefers-color-scheme: light)',
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
    })),
  )
}

describe('Header — przełącznik motywu: jeden ikonowy przycisk, cykl system → light → dark (faza 1 + 2)', () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.documentElement.removeAttribute('data-theme')
    stubSystemScheme('dark')
    mockFetchOnce()
  })

  afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
  })

  it('klik cykluje z systemu na light, zmienia data-theme na korzeniu dokumentu i zapisuje wybór', async () => {
    const user = userEvent.setup()
    await renderHeader()

    await waitFor(() =>
      expect(document.documentElement.getAttribute('data-theme')).toBe('dark'),
    )
    await user.click(themeToggle())

    expect(document.documentElement.getAttribute('data-theme')).toBe('light')
    expect(window.localStorage.getItem('creu-theme')).toBe('light')
  })

  it('pełny cykl: system → light → dark → system (zapis w localStorage po każdym kroku)', async () => {
    const user = userEvent.setup()
    await renderHeader()
    const toggle = themeToggle()

    await user.click(toggle) // system → light
    expect(window.localStorage.getItem('creu-theme')).toBe('light')
    expect(document.documentElement.getAttribute('data-theme')).toBe('light')

    await user.click(toggle) // light → dark
    expect(window.localStorage.getItem('creu-theme')).toBe('dark')
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')

    await user.click(toggle) // dark → system
    expect(window.localStorage.getItem('creu-theme')).toBe('system')
    // System przy stubie „dark" resolveuje z powrotem na dark.
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
  })

  it('odtwarza zapisany wybór po ponownym starcie (nowy mount czyta localStorage)', async () => {
    window.localStorage.setItem('creu-theme', 'light')
    await renderHeader()

    await waitFor(() =>
      expect(document.documentElement.getAttribute('data-theme')).toBe('light'),
    )
  })

  it('bez zapisanego wyboru tryb domyślny to system — przy systemowym dark nakłada dark', async () => {
    await renderHeader()

    await waitFor(() =>
      expect(document.documentElement.getAttribute('data-theme')).toBe('dark'),
    )
    expect(window.localStorage.getItem('creu-theme')).toBeNull()
  })

  it('tryb systemowy respektuje systemowe prefers-color-scheme: light', async () => {
    stubSystemScheme('light')
    await renderHeader()

    await waitFor(() =>
      expect(document.documentElement.getAttribute('data-theme')).toBe('light'),
    )
  })

  it('przycisk motywu jest natywnym buttonem (dostępny z Tab) i ma nazwę dostępną', async () => {
    await renderHeader()

    const button = themeToggle()
    expect(button.tagName).toBe('BUTTON')
    expect(button.getAttribute('tabindex')).not.toBe('-1')
    // aria-label: nazwa dostępna pokazuje aktualny tryb i następny w cyklu.
    expect(button.getAttribute('aria-label')).toMatch(/^Theme: (System|Light|Dark)\. Switch to (System|Light|Dark)\.$/)
  })

  it('Enter na przycisku motywu przełącza tryb (obsługa z klawiatury)', async () => {
    const user = userEvent.setup()
    await renderHeader()

    const button = themeToggle()
    button.focus()
    await user.keyboard('{Enter}')

    expect(document.documentElement.getAttribute('data-theme')).toBe('light')
  })

  it('przycisk motywu osiągalny Tabem od początku nagłówka', async () => {
    const user = userEvent.setup()
    await renderHeader()

    let reached = false
    for (let i = 0; i < 12; i += 1) {
      await user.tab()
      if (document.activeElement?.getAttribute('aria-label')?.startsWith('Theme:')) {
        reached = true
        break
      }
    }
    expect(reached, 'przycisk motywu musi być osiągalny klawiszem Tab').toBe(true)
  })
})

describe('Header — nawigacja i cele linków (bez zmian wobec stanu sprzed fazy)', () => {
  beforeEach(() => {
    mockFetchOnce()
  })

  afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
  })

  it('linki nav prowadzą do tych samych tras (HashRouter: #/…)', async () => {
    await renderHeader()

    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '#/')
    expect(screen.getByRole('link', { name: 'Products' })).toHaveAttribute('href', '#/products')
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '#/contact')
    // GitHub (w miejsce usuniętego About) jest linkiem zewnętrznym —
    // jego cel, nowa karta i noopener pilnowane w teście poniżej.
    expect(screen.queryByRole('link', { name: 'About' })).not.toBeInTheDocument()
  })

  it('link GitHub wskazuje organizację CrystalPlatforms w nowej karcie z noopener', async () => {
    await renderHeader()

    const github = screen.getAllByRole('link', { name: 'GitHub' })[0]
    expect(github).toHaveAttribute('href', 'https://github.com/CrystalPlatforms')
    expect(github).toHaveAttribute('target', '_blank')
    expect(github.getAttribute('rel')).toContain('noopener')
  })

  it('logo prowadzi na stronę główną i ma tekst alternatywny', async () => {
    await renderHeader()

    const logo = screen.getByRole('link', { name: 'CrystalPlatforms' })
    expect(logo).toHaveAttribute('href', '#/')
    expect(screen.getByAltText('CrystalPlatforms').getAttribute('src')).toBe('/images/CrystalLogo.png')
  })
})
