import { useContentData } from '../../hooks/useContentData'
import { ContentData } from '../../types/content'
import { useEffect, useState, type ComponentType } from 'react'
import { IconBrandGithub, IconHome, IconInfoCircle, IconMail, IconMenu, IconPackage } from '@tabler/icons-react'
import { Link } from 'react-router'
import { Drawer, useCreuTheme } from '@crystalplatforms/creu'
import { CREU_THEME_STORAGE_KEY, applyResolvedTheme, type CreuThemeMode } from '../../theme/creu-theme'
import { ThemeToggle } from './ThemeToggle'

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
 */
export function Header() {
  const { header } = useContentData() as ContentData
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { mode, resolvedTheme, setMode } = useCreuTheme({
    defaultValue: 'system',
    storageKey: CREU_THEME_STORAGE_KEY,
  })

  useEffect(() => {
    applyResolvedTheme(resolvedTheme)
  }, [resolvedTheme])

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
    <header className="relative z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-2">
          <Link to="/" className="flex items-center">
            <img
              src="/images/CrystalLogo.png"
              alt="CrystalPlatforms"
              className="h-20 w-auto md:h-24"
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
