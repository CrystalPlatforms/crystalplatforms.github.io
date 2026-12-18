import { Link } from 'react-router'
import { IconDeviceGamepad2 } from '@tabler/icons-react'
import { EmptyState } from '@crystalplatforms/creu'
import { useContentData } from '../hooks/useContentData'
import { usePageMeta } from '../hooks/usePageMeta'
import { getGameBySlug } from '../utils/games'
import { GamePlayer } from '../components/games/GamePlayer'

// Przycisk powrotu do listy gier — wysokość 48px (cele dotykowe ≥ 44 px,
// WCAG 2.2 AA) i jeden akcent strony, jak na pozostałych stronach.
const backButtonClass = 'creu-button creu-button--accent h-12 px-8 justify-center'

/**
 * Strona osadzająca grę (faza 9 — issue #106: nowa oprawa, logika bez zmian).
 * Slug przekazywany z trasy (np. /schools-out).
 *
 * Wzorzec content-driven: najpierw czeka na załadowanie content.json
 * (fetch w useContentData), potem mapuje slug → gra przez getGameBySlug.
 * Nieznany slug → stan „nie znaleziono gry".
 */
export function PlayGame({ slug }: { slug: string }) {
  const content = useContentData()

  // Meta per trasa (faza 10) — tytuł i opis z danych gry; póty gra się nie
  // doładowała (content.json w locie), obowiązują wartości domyślne hooka.
  const game = content?.games ? getGameBySlug(content.games.items, slug) : undefined
  usePageMeta(
    game ? `${game.title} — Play Free Online` : undefined,
    game
      ? `${game.title} — free arcade game by CrystalPlatforms. Play instantly in your browser: no download, no sign-up, just keyboard or touch and a score to beat.`
      : undefined,
  )

  // content.json jeszcze się ładuje (puste {} przed fetch) — nic nie renderuj.
  if (!content?.games) return null

  if (!game) {
    return (
      <main className="flex-grow flex items-center justify-center px-4 py-24">
        <EmptyState
          variant="destructive"
          icon={<IconDeviceGamepad2 aria-hidden="true" className="h-12 w-12 text-creu-fg-muted" />}
          title="Nie znaleziono gry"
          description={
            <>
              Gra o slugu <code>{slug}</code> nie istnieje lub została przeniesiona.
            </>
          }
          action={
            <Link to="/products" className={backButtonClass}>
              Zobacz wszystkie gry
            </Link>
          }
        />
      </main>
    )
  }

  return <GamePlayer game={game} />
}
