import { Link } from 'react-router'
import { IconAppWindow, IconBrandGithub, IconExternalLink, IconWorld } from '@tabler/icons-react'
import { Card, CardBody, CardFooter, CardHeader, CardMedia, Container, Heading } from '@crystalplatforms/creu'
import { ProductSection } from '../components/products/ProductPageLayout'
import { usePageMeta } from '../hooks/usePageMeta'

type Product = {
  title: string
  imageUrl?: string
  description: string
  // Internal link to the product page (used by the "More" button,
  // or as the single main button when there is no openLink).
  link: string
  // External link — when present, renders the "Open" button (GitHub/exsize/wspolniak etc.).
  openLink?: string
  // Link do strony własnej produktu (pages.dev) — gdy jest, karta dostaje trzy
  // przyciski: Website / GitHub / More (a "Open" zmienia etykietę na "GitHub").
  websiteLink?: string
  // Label of the single main button shown when there is no openLink (e.g. "Play Now", "Learn More").
  buttonText?: string
}

const apps: Product[] = [
  {
    title: "ExSize",
    imageUrl: "/images/exsize-preview.png",
    description: "Gamified family chore tracker — parents assign tasks, kids earn ExBucks, shop for avatar items and climb the leaderboards. Installable PWA that works offline.",
    link: "/products/exsize",
    openLink: "https://github.com/CrystalPlatforms/exsize",
    websiteLink: "https://exsize.pages.dev",
  },
  {
    title: "Wspolniak",
    imageUrl: "/images/wspolniak-preview.png",
    description: "Private, invite-only family social app in Polish — photo feed, albums, calendar reminders and real-time chat, self-hosted on your own Cloudflare Workers. Live in production, 100+ releases.",
    link: "/products/wspolniak",
    openLink: "https://github.com/CrystalPlatforms/wspolniak",
    websiteLink: "https://wspolniak.com",
  },
  {
    title: "ADM-CLI",
    imageUrl: "/images/adm-preview.png",
    description: "Developer-focused CLI tool that automates environment setup and provides an AI-powered daily assistant for development workflows",
    link: "/products/adm-cli",
    openLink: "https://github.com/CrystalPlatforms/ADM-CLI",
    websiteLink: "https://adm-cli.pages.dev",
  },
  {
    title: "umux",
    imageUrl: "/images/umux-preview.png",
    description: "Open-source terminal workspace manager for Linux, macOS and Windows — persistent project workspaces, tabs & split panels, SSH, agent status, and desktop notifications when AI CLI tasks finish. Live CLI and sessions that outlive the window — v1.8 is out!",
    link: "/products/umux",
    openLink: "https://github.com/CrystalPlatforms/umux",
    websiteLink: "https://umux.pages.dev",
  },
  {
    title: "Klepai",
    imageUrl: "/images/klepai-preview.png",
    description: "Private, self-hosted LLM manager — a desktop chat app for Linux, macOS and Windows that talks to your own model servers (Ollama first-class). Agent mode with Claude Code & Codex CLI, skill library and permission gates — everything local, no telemetry. Alpha v0.0.2 out now!",
    link: "/products/klepai",
    openLink: "https://github.com/CrystalPlatforms/klepai",
    websiteLink: "https://klepai.pages.dev",
  },
  {
    title: "Creu",
    imageUrl: "/images/creu-preview.png",
    description: "React component library in a light neumorphic style: 126 components, dark and light themes built in, zero runtime dependencies. Every component has a live demo in the docs. In development, fully open-source.",
    link: "/products/creu",
    openLink: "https://github.com/CrystalPlatforms/creudocs",
    websiteLink: "https://creu.pages.dev",
  },
]

const games: Product[] = [
  {
    title: "School's Out!",
    imageUrl: "/images/schoolsout.png",
    description: "Dodge, jump, survive — and tap out Morse code mid-air to bank bonus energy. Five characters, 14 levels, one high score to beat!",
    link: "/schools-out",
    buttonText: "Play Now",
  },
  {
    title: "Coin Collector",
    imageUrl: "/images/coincollector.png",
    description: "High-speed lane-dodging survival — weave between three lanes, grab falling coins and outlast ever-faster obstacles. One hit and it's game over!",
    link: "/coin-collector",
    buttonText: "Play Now",
  },
  {
    title: "Sprint'n Survive!",
    imageUrl: "/images/sprintandsurvive.png",
    description: "A retro runner with a real finish line — jump the neon pillars, score points for every obstacle you dodge and survive the full 1000 meters to victory.",
    link: "/sprint-and-survive",
    buttonText: "Play Now",
  },
]

// Przyciski kafelka — standard creu-button, wysokość 48px jak przyciski akcji
// na stronach produktowych (korekta ownera: wyższe od domyślnych).
const tileButtonAccent = 'creu-button creu-button--accent h-12 flex-1 justify-center'
const tileButtonBordered = 'creu-button creu-button--bordered h-12 flex-1 justify-center'

// Unified card for both games and apps — same size, same style.
function ProductCard({ product }: { product: Product }) {
  const isGithub = !!product.openLink && product.openLink.includes('github.com')

  return (
    <Card variant="bordered" hoverable className="flex h-full flex-col">
      {/* Podgląd — sztywny pas jak w showcase na stronie głównej, więc wszystkie
          karty są równe niezależnie od proporcji zrzutu (zero CLS). */}
      <CardMedia src={product.imageUrl} alt={product.title} height={180}>
        {!product.imageUrl && (
          <div className="flex h-full w-full items-center justify-center p-6">
            <IconAppWindow aria-hidden="true" className="h-16 w-16 text-creu-fg-muted" />
          </div>
        )}
      </CardMedia>

      <CardHeader title={product.title} titleAs="h3" />

      <CardBody>
        <p className="text-creu-fg-muted">{product.description}</p>
      </CardBody>

      {/* Przyciski — przyklejone do dołu, więc karty w rzędzie się wyrównują.
          Cele linków 1:1 jak przed fazą (guard testy pilnują hrefów). */}
      <CardFooter className="justify-center">
        {product.openLink ? (
          <div className={`flex w-full ${product.websiteLink ? 'gap-2' : 'gap-3'}`}>
            {product.websiteLink && (
              <a
                href={product.websiteLink}
                target="_blank"
                rel="noopener noreferrer"
                className={tileButtonAccent}
              >
                <IconWorld aria-hidden="true" className="h-4 w-4" />
                Website
              </a>
            )}
            {/* Przycisk otwierania: primary, gdy nie ma Website (jest wtedy
                główną akcją kafelka — korekta ownera); bordered obok Website.
                Etykieta „GitHub" dla repozytoriów, „Open" dla reszty
                (korekta ownera: ADM-CLI dostaje „GitHub"). */}
            <a
              href={product.openLink}
              target="_blank"
              rel="noopener noreferrer"
              className={product.websiteLink ? tileButtonBordered : tileButtonAccent}
            >
              {isGithub ? (
                <IconBrandGithub aria-hidden="true" className="h-4 w-4" />
              ) : (
                <IconExternalLink aria-hidden="true" className="h-4 w-4" />
              )}
              {isGithub ? 'GitHub' : 'Open'}
            </a>
            <Link to={product.link} className={tileButtonBordered}>
              More
            </Link>
          </div>
        ) : (
          <Link to={product.link} className={`${tileButtonAccent} w-full`}>
            {product.buttonText || 'Learn More'}
          </Link>
        )}
      </CardFooter>
    </Card>
  )
}

/**
 * Strona /products w szacie Creu (faza 8 — issue #104; kafelek Creu faza 7 —
 * issue #105). Dane produktów bez zmian: tytuły, opisy, obrazy i cele linków
 * 1:1 jak przed fazą (websiteLink → Website, openLink → GitHub/Open, link →
 * More; gry → Play Now). Sekcje Apps/Games w arkuszowym rytmie ProductSection.
 */
export function Products() {
  // Meta per trasa (faza 10).
  usePageMeta(
    'Our Products — Games, Apps & Tools',
    'Browse every CrystalPlatforms product: free browser games you can play instantly and open-source apps and developer tools you can self-host on your machine.',
  )

  return (
    <main className="flex-grow">
      <Container maxWidth="lg" padding="lg">
        <div className="py-12 sm:py-16">
          <Heading level={1} className="text-4xl sm:text-5xl">
            Our Products
          </Heading>

          <div className="mt-12 space-y-16">
            {/* Apps — jak wcześniej pierwsze */}
            <ProductSection index="01" title="Apps">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {apps.map((app, index) => (
                  <ProductCard key={index} product={app} />
                ))}
              </div>
            </ProductSection>

            {/* Games — jak wcześniej drugie */}
            <ProductSection index="02" title="Games">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {games.map((game, index) => (
                  <ProductCard key={index} product={game} />
                ))}
              </div>
            </ProductSection>
          </div>
        </div>
      </Container>
    </main>
  )
}
