import { useContentData } from '../../hooks/useContentData'
import { ContentData } from '../../types/content'
import { useEffect, useState, type ComponentType } from 'react'
import { IconBrandGithub, IconHome, IconInfoCircle, IconMail, IconMenu, IconPackage } from '@tabler/icons-react'
import { Link } from 'react-router'
import { Drawer, useCreuTheme } from '@crystalplatforms/creu'
import { CREU_THEME_STORAGE_KEY, applyResolvedTheme, type CreuThemeMode } from '../../theme/creu-theme'
import { ThemeToggle } from './ThemeToggle'
import { cn } from '../../utils/helpers'

const navIconMap: Record<string, ComponentType<{ className?: string }>> = {
  'Home': IconHome,
  'Products': IconPackage,
  'About': IconInfoCircle,
  'Contact': IconMail,
}

// Przyciski w pillu są czysto-Creu: klasy biblioteki dają hover (accent-soft)
// i miękki stan wciśnięcia (:active → var(--creu-inset-soft)).
const navLinkClass = 'creu-button creu-button--plain creu-button--sm'

const iconLinkClass = 'creu-icon-button creu-icon-button--plain creu-icon-button--sm'

const pillClass =
  'flex items-center gap-1 rounded-full border border-creu-border bg-creu-surface-raised px-2 py-2 shadow-[var(--creu-raise)]'

// Kolejność cyklu przełącznika motywu: system → light → dark → system.
const THEME_CYCLE: CreuThemeMode[] = ['system', 'light', 'dark']

/**
 * Nagłówek pilota (faza 2 redesignu): duże logo po lewej, nawigacja w pillu
 * (jak wcześniej) po prawej. Źródło prawdy motywu: useCreuTheme — tryb domyślny
 * „system", zapis w localStorage pod CREU_THEME_STORAGE_KEY; resolvedTheme
 * nakładany jest na <html data-theme> (przed malowaniem robi to inline
 * bootstrap z index.html). Przełącznik: jeden ikonowy przycisk (ThemeToggle).
 * Na desktopie nagłówek jest przyklejony do góry, ale po przescrolowaniu
 * logo się zwija — zostaje sam pasek nawigacji (nie zasłania połowy strony).
 */
export function Header() {
  const { header } = useContentData() as ContentData
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  // Stan scrolla (desktop): po przescrolowaniu logo się zwija — sticky
  // zostaje tylko pasek nawigacji, przyklejony pod sam sufit.
  const [isScrolled, setIsScrolled] = useState(false)
  const { mode, resolvedTheme, setMode } = useCreuTheme({
    defaultValue: 'system',
    storageKey: CREU_THEME_STORAGE_KEY,
  })

  useEffect(() => {
    applyResolvedTheme(resolvedTheme)
  }, [resolvedTheme])

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!header) return null

  const nextMode = THEME_CYCLE[(THEME_CYCLE.indexOf(mode) + 1) % THEME_CYCLE.length]

  const navItems = header.navItems.map((item, index) => {
    const NavIcon = navIconMap[item.text]
    if (!item.link) {
      return (
        <span key={index} className="px-3 py-2 text-sm font-medium text-creu-fg-muted/50">
          {item.text}
        </span>
      )
    }
    const icon = NavIcon ? <NavIcon aria-hidden="true" className="h-4 w-4" /> : null
    return item.link.startsWith('/') ? (
      <Link key={index} to={item.link} className={navLinkClass}>
        {icon}
        {item.text}
      </Link>
    ) : (
      <a
        key={index}
        href={item.link}
        className={navLinkClass}
        target="_blank"
        rel="noopener noreferrer"
      >
        {icon}
        {item.text}
      </a>
    )
  })

  const githubLink = (
    <a
      href="https://github.com/CrystalPlatforms"
      target="_blank"
      rel="noopener noreferrer"
      className={iconLinkClass}
      aria-label="GitHub"
    >
      <IconBrandGithub aria-hidden="true" className="h-5 w-5" />
    </a>
  )

  const themeToggle = (withLabel: boolean) => (
    <ThemeToggle mode={mode} next={nextMode} onCycle={() => setMode(nextMode)} withLabel={withLabel} />
  )

  return (
    <header className="sticky top-0 z-50 bg-creu-bg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-2">
          <Link to="/" className="flex items-center overflow-hidden">
            <img
              src="/images/CrystalLogo.png"
              alt="CrystalPlatforms"
              // Po przescrolowaniu logo kurczy się do kompaktowego (48px) po
              // lewej — pasek nawigacji zostaje pod sufitem i oddaje pion strony.
              className={cn(
                'h-40 w-auto md:h-48 transition-[height] duration-300',
                isScrolled && 'h-12 md:h-12',
              )}
            />
          </Link>

          {/* Desktop: nawigacja w pillu (jak wcześniej). */}
          <nav aria-label="Main" className={`${pillClass} hidden md:flex`}>
            {navItems}
            {githubLink}
            {themeToggle(false)}
          </nav>

          {/* Mobile: motyw + menu w małym pillu. */}
          <div className={`${pillClass} md:hidden`}>
            {themeToggle(false)}
            <button
              type="button"
              aria-label="Open menu"
              className="creu-icon-button creu-icon-button--plain creu-icon-button--sm"
              onClick={() => setIsMenuOpen(true)}
            >
              <IconMenu aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu — Drawer z Creu (Escape, backdrop, zamykanie wbudowane). */}
      <Drawer
        open={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        side="right"
        size="sm"
        aria-label="Menu"
        showClose
      >
        <nav aria-label="Mobile" className="flex flex-col gap-2">
          {header.navItems.map((item, index) => {
            const NavIcon = navIconMap[item.text]
            if (!item.link) {
              return (
                <span
                  key={index}
                  className="rounded-lg px-4 py-3 text-base font-medium text-creu-fg-muted/50"
                >
                  {item.text}
                </span>
              )
            }
            const icon = NavIcon ? <NavIcon aria-hidden="true" className="h-4 w-4" /> : null
            return item.link.startsWith('/') ? (
              <Link
                key={index}
                to={item.link}
                className="flex items-center gap-2 rounded-lg bg-creu-surface px-4 py-3 text-base font-medium text-creu-fg transition-colors duration-200 hover:bg-creu-accent-soft"
                onClick={() => setIsMenuOpen(false)}
              >
                {icon}
                {item.text}
              </Link>
            ) : (
              <a
                key={index}
                href={item.link}
                className="flex items-center gap-2 rounded-lg bg-creu-surface px-4 py-3 text-base font-medium text-creu-fg transition-colors duration-200 hover:bg-creu-accent-soft"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
              >
                {icon}
                {item.text}
              </a>
            )
          })}

          <a
            href="https://github.com/CrystalPlatforms"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg bg-creu-surface px-4 py-3 text-base font-medium text-creu-fg transition-colors duration-200 hover:bg-creu-accent-soft"
            onClick={() => setIsMenuOpen(false)}
          >
            <IconBrandGithub aria-hidden="true" className="h-4 w-4" />
            GitHub
          </a>
        </nav>

        <div className="mt-6 border-t border-creu-border pt-6">
          {themeToggle(true)}
        </div>
      </Drawer>
    </header>
  )
}
