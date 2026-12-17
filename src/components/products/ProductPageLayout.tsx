import type { ComponentType, ReactNode } from 'react'
import { Card, CardBody, Container, Heading, Text } from '@crystalplatforms/creu'
import { Link } from 'react-router'
import { IconArrowLeft } from '@tabler/icons-react'

/** Jeden przycisk w panelu akcji. href wewnętrzny („/…") → react-router, zewnętrzny → <a target=_blank>. */
export interface ProductCtaAction {
  label: string
  href: string
  icon?: ComponentType<{ className?: string }>
  /** „accent" (domyślnie) = przycisk główny, „bordered" = drugorzędny. */
  variant?: 'accent' | 'bordered'
}

export interface ProductCta {
  heading: string
  description?: ReactNode
  actions: ProductCtaAction[]
  /** Dopisek pod przyciskami (np. „builds are unsigned"). */
  footnote?: ReactNode
}

export interface ProductPageLayoutProps {
  /** Rzeczywisty logotyp produktu — pliki w public/images/logos/. `logo` =
   * jeden wariant na oba motywy; para `logoDark`/`logoLight` przełącza się
   * z motywem (data-theme). Logo stoi przed nazwą, bez tła (bez chipa). */
  logo?: string
  logoDark?: string
  logoLight?: string
  /** Awaryjna ikona (Tabler), gdy produkt nie ma jeszcze logotypu. */
  icon?: ComponentType<{ className?: string }>
  /** Nazwa produktu — jedyny <h1> na stronie. */
  title: string
  /** Tagline pod nazwą (może zawierać inline kod — Snippet). Opcjonalny —
   * strony bez podtytułu (np. indeks guide'a) renderują samą nazwę. */
  tagline?: ReactNode
  /** Panel akcji (otwórz/pobierz) w prawej kolumnie hero — statyczny. */
  cta?: ProductCta
  /** Zamiennik `cta`: własny panel w prawej kolumnie hero (EgraTor —
   * dynamiczny panel pobierania z API GitHuba). */
  heroPanel?: ReactNode
  /** Cel i etykieta linku powrotnego na dole strony (domyślnie
   * „Back to Products" → /products; podstrony guide'a wracają do indeksu). */
  backHref?: string
  backLabel?: string
  /** Sekcje treści strony (komponenty ProductSection). Opcjonalne — indeksy
   * bez sekcji (np. /game-guide) renderują sam hero. */
  children?: ReactNode
}

// Uniwersalny rozmiar przycisków na stronach produktowych: wysokość 48px
// (jak kafelki na stronie głównej), tekst bez skalowania (domyślny rozmiar
// creu-button, bez --lg i bez text-*).
const buttonClass = (variant: ProductCtaAction['variant']) =>
  variant === 'bordered'
    ? 'creu-button creu-button--bordered h-12 w-full justify-center px-8'
    : 'creu-button creu-button--accent h-12 w-full justify-center px-8'

// „Back to Products" — większy (uniwersalna wysokość 48px jak przyciski akcji),
// ale napis bez powiększania (domyślny rozmiar tekstu creu-button).
const backLinkClass = 'creu-button creu-button--bordered h-12 px-8'

/** Panel akcji — „półka produktu": nagłówek, opis, przyciski pionowo pełnej szerokości. */
function CtaPanel({ cta }: { cta: ProductCta }) {
  return (
    <Card variant="raised" className="h-full w-full">
      <CardBody className="flex h-full flex-col gap-4">
        <Heading level={2} className="text-xl sm:text-2xl">
          {cta.heading}
        </Heading>
        {cta.description && (
          <Text tone="muted">{cta.description}</Text>
        )}
        <div className="mt-auto flex flex-col gap-2 pt-2">
          {cta.actions.map((action, index) => {
            const ActionIcon = action.icon
            return action.href.startsWith('/') ? (
              <Link key={index} to={action.href} className={buttonClass(action.variant)}>
                {ActionIcon && <ActionIcon aria-hidden="true" className="h-5 w-5" />}
                {action.label}
              </Link>
            ) : (
              <a
                key={index}
                href={action.href}
                className={buttonClass(action.variant)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {ActionIcon && <ActionIcon aria-hidden="true" className="h-5 w-5" />}
                {action.label}
              </a>
            )
          })}
        </div>
        {cta.footnote && <div className="text-sm">{cta.footnote}</div>}
      </CardBody>
    </Card>
  )
}

/**
 * Sekcja treści strony produktowej: nagłówek po lewej z cienką linią
 * (hairline) i mono indeks po prawej — arkusz specyfikacji, nie katalog.
 * Indeks jest dekoracyjny (aria-hidden).
 */
export function ProductSection({
  index,
  title,
  children,
}: {
  index?: string
  title: string
  children: ReactNode
}) {
  return (
    <section>
      <div className="flex items-baseline justify-between gap-4 border-b border-creu-border pb-3">
        <Heading level={2} className="text-2xl sm:text-3xl">
          {title}
        </Heading>
        {index && (
          <span aria-hidden="true" className="font-mono text-sm text-creu-fg-muted">
            {index}
          </span>
        )}
      </div>
      <div className="mt-6">{children}</div>
    </section>
  )
}

/**
 * Wspólny szkielet strony produktowej w Creu (issues #102/#103, układ po
 * przebudowie 2026-12-16): hero w asymetrycznym splicie — po lewej treść
 * (chip z ikoną → h1 → tagline), po prawej panel akcji (półka produktu);
 * niżej sekcje z lewymi nagłówkami i mono indeksami. Treść i cele linków
 * pochodzą od stron — layout niczego nie wymyśla.
 */
export function ProductPageLayout({
  logo,
  logoDark,
  logoLight,
  icon: Icon,
  title,
  tagline,
  cta,
  heroPanel,
  backHref = '/products',
  backLabel = 'Back to Products',
  children,
}: ProductPageLayoutProps) {
  return (
    <main className="flex-grow">
      <Container maxWidth="lg" padding="lg">
        {/* Hero: treść po lewej, akcja w panelu po prawej. */}
        <section className="grid gap-8 py-12 sm:py-16 md:grid-cols-[minmax(0,1fr)_360px] md:items-center md:gap-12">
          <header>
            {/* Logotyp przed nazwą, bez tła — większy niż poprzedni chip. */}
            <div className="flex items-center gap-4">
              {logoDark && logoLight ? (
                <>
                  <img
                    src={logoDark}
                    alt=""
                    aria-hidden="true"
                    className="logo-theme-dark h-14 w-14 shrink-0 object-contain sm:h-16 sm:w-16"
                  />
                  <img
                    src={logoLight}
                    alt=""
                    aria-hidden="true"
                    className="logo-theme-light h-14 w-14 shrink-0 object-contain sm:h-16 sm:w-16"
                  />
                </>
              ) : logo ? (
                <img
                  src={logo}
                  alt=""
                  aria-hidden="true"
                  className="h-14 w-14 shrink-0 object-contain sm:h-16 sm:w-16"
                />
              ) : (
                Icon && (
                  <Icon
                    aria-hidden="true"
                    className="h-12 w-12 shrink-0 text-creu-accent sm:h-14 sm:w-14"
                  />
                )
              )}
              <Heading level={1} className="text-4xl sm:text-5xl">
                {title}
              </Heading>
            </div>
            {tagline && (
              <div className="mt-4 max-w-xl">
                <Text tone="muted" className="text-lg">
                  {tagline}
                </Text>
              </div>
            )}
          </header>
          <div className="w-full md:justify-self-end">{heroPanel ?? (cta && <CtaPanel cta={cta} />)}</div>
        </section>

        {/* Sekcje treści */}
        {children && <div className="space-y-16">{children}</div>}

        {/* Link powrotny — domyślnie „Back to Products", podstrony mogą wracać
            do własnego indeksu (np. Game Guide) */}
        <div className="mt-16 pb-16">
          <Link to={backHref} className={backLinkClass}>
            <IconArrowLeft aria-hidden="true" className="h-4 w-4" /> {backLabel}
          </Link>
        </div>
      </Container>
    </main>
  )
}
