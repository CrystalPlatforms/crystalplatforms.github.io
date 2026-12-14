import type { ComponentType } from 'react'
import { IconDeviceDesktop, IconMoon, IconSun } from '@tabler/icons-react'
import type { CreuThemeMode } from '../../theme/creu-theme'

const iconMap: Record<CreuThemeMode, ComponentType<{ className?: string }>> = {
  system: IconDeviceDesktop,
  light: IconSun,
  dark: IconMoon,
}

const labelMap: Record<CreuThemeMode, string> = {
  system: 'System',
  light: 'Light',
  dark: 'Dark',
}

interface ThemeToggleProps {
  /** Aktualny tryb (źródło prawdy: useCreuTheme w Headerze). */
  mode: CreuThemeMode
  /** Tryb, na który przełączy kolejne kliknięcie (cykl system → light → dark). */
  next: CreuThemeMode
  onCycle: () => void
  /** Pokazuje nazwę trybu obok ikony (wersja w menu mobilnym). */
  withLabel?: boolean
  className?: string
}

/**
 * Przełącznik motywu — jeden ikonowy przycisk cyklący tryby
 * system → light → dark → system. Ikona pokazuje AKTUALNY tryb.
 * Stan trzyma useCreuTheme w Headerze (jedno źródło prawdy dla obu
 * egzemplarzy: desktopowy pill i menu mobilne).
 */
export function ThemeToggle({ mode, next, onCycle, withLabel = false, className }: ThemeToggleProps) {
  const Icon = iconMap[mode]
  // Czysto-Creu: klasy biblioteki z miękkim stanem wciśnięcia (:active → inset).
  const creuClass = withLabel
    ? 'creu-button creu-button--plain creu-button--sm'
    : 'creu-icon-button creu-icon-button--plain creu-icon-button--sm'
  return (
    <button
      type="button"
      onClick={onCycle}
      aria-label={`Theme: ${labelMap[mode]}. Switch to ${labelMap[next]}.`}
      title={`Theme: ${labelMap[mode]}. Switch to ${labelMap[next]}.`}
      className={className ?? creuClass}
    >
      <Icon aria-hidden="true" className="h-5 w-5" />
      {withLabel && <span>{labelMap[mode]}</span>}
    </button>
  )
}
