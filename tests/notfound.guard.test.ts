import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'

// 404 guard — customowa strona „nie znaleziono" (src/pages/NotFound.tsx).
// Zły adres może trafić do odwiedzającego na dwa sposoby i każdy obsługuje
// inna część projektu:
//  1. zła trasa W aplikacji, np. crystal-studio.dev/#/nie-ma-takiej — łapie ją
//     trasa catch-all (path="*") w App.tsx,
//  2. zła ścieżka BEZ hasha, np. crystal-studio.dev/nie-ma-takiej — tej aplikacja
//     nawet nie zobaczy, bo GitHub Pages zwraca swój plik 404.html. Nasz
//     public/404.html musi przekazać sterowanie do aplikacji (→ /#/404).

const readFile = (name: string) => readFileSync(name, 'utf-8')

const app = readFile('src/App.tsx')
const page = readFile('src/pages/NotFound.tsx')
const fallback = readFile('public/404.html')

describe('404 — zła trasa w aplikacji', () => {
  it('App.tsx rejestruje trasę catch-all (path="*") renderującą NotFound', () => {
    expect(app).toContain("import { NotFound } from './pages/NotFound'")
    expect(app).toContain('<Route path="*" element={<NotFound />} />')
  })

  it('strona ma przycisk „Refresh" i link „Back to Home" prowadzący do /', () => {
    expect(page).toContain('Refresh')
    expect(page).toContain('Back to Home')
    expect(page).toContain('to="/"')
  })

  it('przycisk „Refresh" odświeża bieżącą stronę', () => {
    expect(page).toContain('window.location.reload()')
  })
})

describe('404 — zła ścieżka bez hasha (GitHub Pages)', () => {
  it('404.html przekazuje sterowanie do aplikacji na trasę /#/404', () => {
    expect(fallback).toContain("location.replace('/#/404')")
  })

  it('404.html ma statyczny link do strony głównej (działa bez JavaScriptu)', () => {
    expect(fallback).toContain('href="/"')
  })

  it('404.html używa nazwy marki „CrystalPlatforms" (bez starych wariantów)', () => {
    expect(fallback).toContain('CrystalPlatforms')
    expect(fallback).not.toMatch(/CrystalGames|Crystal\s+Games?\s+Studio/i)
  })
})
