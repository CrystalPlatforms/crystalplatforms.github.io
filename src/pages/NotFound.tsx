import { Link } from 'react-router'
import { cn } from '../utils/helpers'
import { gameButton, pixelBorder } from '../utils/game-effects'
import './NotFound.css'

/**
 * Strona 404. Renderuje ją trasa catch-all (path="*" w App.tsx), więc ma
 * nagłówek i stopkę jak każda inna podstrona.
 *
 * Zły adres bez hasha (np. crystal-studio.dev/nie-ma) obsługuje GitHub Pages:
 * serwuje wtedy public/404.html, który przenosi tutaj, na /#/404.
 */
export function NotFound() {
  return (
    <main className="flex-grow flex flex-col items-center justify-center px-4 py-8">
      {/* React 19 sam przenosi <title> do <head>; po wyjściu ze strony wraca tytuł z index.html. */}
      <title>Page not found | CrystalPlatforms</title>
      <h1 className="sr-only">Page not found</h1>

      {/* Buźka jest dekoracją: czytnik ekranu dostaje sam nagłówek. */}
      <div className="not-found-face text-indigo-200" aria-hidden="true">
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

      <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
        <button
          type="button"
          onClick={() => window.location.reload()}
          className={cn(
            "w-full sm:w-auto flex items-center justify-center px-8 py-3 text-base font-medium touch-manipulation",
            "border border-indigo-400/40 bg-indigo-500/5",
            "text-indigo-200 hover:text-white hover:bg-indigo-500/15",
            "rounded-lg transition-[color,background-color]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900"
          )}
        >
          Refresh
        </button>
        <Link
          to="/"
          className={cn(
            "w-full sm:w-auto flex items-center justify-center px-8 py-3 text-base font-medium touch-manipulation",
            "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500",
            "text-white rounded-lg",
            pixelBorder,
            gameButton,
            "hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900"
          )}
        >
          Back to Home
        </Link>
      </div>
    </main>
  )
}
