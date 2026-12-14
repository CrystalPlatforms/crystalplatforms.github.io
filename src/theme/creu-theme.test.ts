// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest'
import {
  CREU_THEME_STORAGE_KEY,
  DEFAULT_THEME_MODE,
  isThemeMode,
  readStoredThemeMode,
  writeStoredThemeMode,
  resolveTheme,
  getAppliedTheme,
  applyResolvedTheme,
} from './creu-theme'

// Unit testy fundamentu motywu Creu (issue #98, faza 1).
// Motyw żyje na <html data-theme> i w localStorage pod CREU_THEME_STORAGE_KEY —
// ta sama semantyka wartości co useCreuTheme z biblioteki: light | dark | system.

describe('creu-theme — tryby', () => {
  it('isThemeMode akceptuje wyłącznie light, dark i system', () => {
    expect(isThemeMode('light')).toBe(true)
    expect(isThemeMode('dark')).toBe(true)
    expect(isThemeMode('system')).toBe(true)
    expect(isThemeMode('purple')).toBe(false)
    expect(isThemeMode(null)).toBe(false)
    expect(isThemeMode(undefined)).toBe(false)
  })

  it('DEFAULT_THEME_MODE to system (decyzja ownera: motyw systemowy domyślnie)', () => {
    expect(DEFAULT_THEME_MODE).toBe('system')
  })
})

describe('creu-theme — trwałość wyboru (localStorage)', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('readStoredThemeMode odczytuje zapisany tryb', () => {
    window.localStorage.setItem(CREU_THEME_STORAGE_KEY, 'light')
    expect(readStoredThemeMode()).toBe('light')
  })

  it('readStoredThemeMode zwraca null dla niepoprawnej wartości', () => {
    window.localStorage.setItem(CREU_THEME_STORAGE_KEY, 'sepia')
    expect(readStoredThemeMode()).toBeNull()
  })

  it('readStoredThemeMode zwraca null, gdy klucza nie ma', () => {
    expect(readStoredThemeMode()).toBeNull()
  })

  it('writeStoredThemeMode zapisuje tryb pod wspólnym kluczem', () => {
    writeStoredThemeMode('system')
    expect(window.localStorage.getItem(CREU_THEME_STORAGE_KEY)).toBe('system')
  })
})

describe('creu-theme — resolve trybu na motyw', () => {
  it('light i dark resolveują na siebie', () => {
    expect(resolveTheme('light')).toBe('light')
    expect(resolveTheme('dark')).toBe('dark')
  })

  it('system z matchMedia bez light preference resolveuje na dark', () => {
    window.matchMedia = ((query: string) => ({
      matches: false,
      media: query,
    })) as unknown as typeof window.matchMedia
    expect(resolveTheme('system')).toBe('dark')
  })

  it('system respektuje prefers-color-scheme: light, gdy matchMedia tak odpowie', () => {
    window.matchMedia = ((query: string) => ({
      matches: query === '(prefers-color-scheme: light)',
      media: query,
    })) as unknown as typeof window.matchMedia
    expect(resolveTheme('system')).toBe('light')
  })
})

describe('creu-theme — nakładanie motywu na korzeń dokumentu', () => {
  it('applyResolvedTheme ustawia data-theme na documentElement', () => {
    applyResolvedTheme('light')
    expect(getAppliedTheme()).toBe('light')
    expect(document.documentElement.getAttribute('data-theme')).toBe('light')
  })

  it('getAppliedTheme traktuje brak atrybutu jako dark (motyw domyślny)', () => {
    document.documentElement.removeAttribute('data-theme')
    expect(getAppliedTheme()).toBe('dark')
  })
})
