/**
 * Fundament motywu Creu — cienka warstwa nad `data-theme` na <html>.
 *
 * Creu przełącza motywy jednym atrybutem `data-theme` ("dark" domyślny,
 * "light" opcjonalny). Ta warstwa trzyma:
 *  - klucz localStorage (współdzielony z komponentem <ThemeSwitcher> z Creu,
 *    który przechowuje tryb: "light" | "dark" | "system"),
 *  - resolve'owanie trybu "system" przez prefers-color-scheme,
 *  - nakładanie rozwiązanego motywu na korzeń dokumentu.
 *
 * Identyczna logika żyje inline w index.html (bootstrap przed pierwszym
 * malowaniem — zero FOUC). Zmiana tutaj wymaga zmiany tam (i vice versa).
 */

export type CreuThemeMode = 'light' | 'dark' | 'system'
export type CreuResolvedTheme = 'light' | 'dark'

/** Klucz localStorage — wspólny dla inline bootstrapu, ThemeSwitcher i testów. */
export const CREU_THEME_STORAGE_KEY = 'creu-theme'

/** Tryb domyślny (decyzja ownera: motyw systemowy). */
export const DEFAULT_THEME_MODE: CreuThemeMode = 'system'

/** Systemowa media query dla motywu — identyczna jak w useCreuTheme (Creu). */
const SYSTEM_LIGHT_QUERY = '(prefers-color-scheme: light)'

export function isThemeMode(value: unknown): value is CreuThemeMode {
  return value === 'light' || value === 'dark' || value === 'system'
}

/** Odczyt zapisanego trybu; niepoprawna wartość / brak storage → null. */
export function readStoredThemeMode(): CreuThemeMode | null {
  try {
    const raw = window.localStorage.getItem(CREU_THEME_STORAGE_KEY)
    return isThemeMode(raw) ? raw : null
  } catch {
    return null
  }
}

/** Zapis trybu; storage może być niedostępny (tryb prywatny) — po prostu pomijamy. */
export function writeStoredThemeMode(mode: CreuThemeMode): void {
  try {
    window.localStorage.setItem(CREU_THEME_STORAGE_KEY, mode)
  } catch {
    /* brak dostępu do storage — wybór bywa niezapamiętany, motyw działa dalej */
  }
}

/** Resolve trybu na konkretny motyw; "system" pyta prefers-color-scheme. */
export function resolveTheme(mode: CreuThemeMode): CreuResolvedTheme {
  if (mode === 'light') return 'light'
  if (mode === 'dark') return 'dark'
  try {
    return window.matchMedia(SYSTEM_LIGHT_QUERY).matches ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

/** Motyw obecnie nałożony na korzeń dokumentu. */
export function getAppliedTheme(): CreuResolvedTheme {
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'
}

/** Nakłada motyw na <html data-theme="..."> (jedyny punkt styku z DOM). */
export function applyResolvedTheme(theme: CreuResolvedTheme): void {
  document.documentElement.setAttribute('data-theme', theme)
}
