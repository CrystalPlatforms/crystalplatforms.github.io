import { Link } from 'react-router'
import { usePageMeta } from '../hooks/usePageMeta'
import './NotFound.css'

// Przyciski 404 — standard creu-button, wysokość 48px (cele dotykowe ≥ 44 px,
// WCAG 2.2 AA); na telefonie jeden pod drugim na pełnej szerokości, od sm
// obok siebie. Akcent tylko na „Back to Home", „Refresh" drugorzędny —
// jak przyciski akcji na pozostałych stronach w Creu.
const refreshButtonClass = 'creu-button creu-button--bordered h-12 w-full justify-center px-8 sm:w-auto'
const homeButtonClass = 'creu-button creu-button--accent h-12 w-full justify-center px-8 sm:w-auto'

/**
 * Strona 404 (faza 9 — issue #106; korekty ownera 2026-12-18). Animowana
 * buźka zostaje w oryginale (kreski rysują się kolorem motywu przez
 * currentColor); tło i przyciski przechodzą na Creu — strona dziedziczy
 * tło/tekst z powłoki aplikacji (bg-creu-bg/text-creu-fg), przyciski to
 * standard creu-button.
 *
 * Renderuje ją trasa catch-all (path="*" w App.tsx), więc ma nagłówek i stopkę
 * jak każda inna podstrona. Zły adres bez hasha (np. crystal-studio.dev/nie-ma)
 * obsługuje GitHub Pages: serwuje wtedy public/404.html, który przenosi tutaj,
 * na /#/404.
 */
export function NotFound() {
  // Meta per trasa (faza 10 — issue #107) zamiast inline <title>.
  usePageMeta(
    'Page not found',
    "The page you're looking for doesn't exist or has been moved — head back to CrystalPlatforms for our free browser games and open-source apps and tools.",
  )

  return (
    <main className="flex-grow flex flex-col items-center justify-center px-4 py-8">
      <h1 className="sr-only">Page not found</h1>

      {/* Buźka jest dekoracją: czytnik ekranu dostaje sam nagłówek. Kolor kropek
          (currentColor) pod motyw — token creu-fg-muted zamiast starego indigo. */}
      <div className="not-found-face text-creu-fg-muted" aria-hidden="true">
        {/* From Uiverse.io by preet_7613 */}
        <svg className="face" viewBox="0 0 320 380" focusable="false">
          <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="25">
            <g className="face__eyes" transform="translate(0,112.5)">
              <g transform="translate(15,0)">
                <polyline className="face__eye-lid" points="37,0 0,120 75,120" />
                <polyline className="face__pupil" points="55,120 55,155" strokeDasharray="35 35" />
              </g>
              <g transform="translate(230,0)">
                <polyline className="face__eye-lid" points="37,0 0,120 75,120" />
                <polyline className="face__pupil" points="55,120 55,155" strokeDasharray="35 35" />
              </g>
            </g>
            <rect className="face__nose" x="132.5" y="112.5" width="55" height="155" rx="4" ry="4" />
            <g transform="translate(65,334)" strokeDasharray="102 102">
              <path className="face__mouth-left" d="M 0 30 C 0 30 40 0 95 0" />
              <path className="face__mouth-right" d="M 95 0 C 150 0 190 30 190 30" />
            </g>
          </g>
        </svg>
      </div>

      <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">
        <button type="button" onClick={() => window.location.reload()} className={refreshButtonClass}>
          Refresh
        </button>
        <Link to="/" className={homeButtonClass}>
          Back to Home
        </Link>
      </div>
    </main>
  )
}
