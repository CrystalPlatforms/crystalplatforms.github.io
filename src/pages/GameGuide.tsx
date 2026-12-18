import type { ReactNode } from 'react'
import {
  IconArrowLeft,
  IconBolt,
  IconBook,
  IconDeviceGamepad2,
  IconKeyboard,
  IconSpace,
  IconTrophy,
} from '@tabler/icons-react'
import { Card, CardBody, CardHeader, Heading, Kbd, Note, Text } from '@crystalplatforms/creu'
import { ProductPageLayout, ProductSection } from '../components/products/ProductPageLayout'
import { usePageMeta } from '../hooks/usePageMeta'

// Blok „Mechanics" — karta z tytułem i opisem (dawne kolorowe kafle → neutralna
// karta bordered pod motyw; akcent zarezerwowany dla CTA, jak na innych stronach).
function MechanicCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Card variant="bordered">
      <CardHeader title={title} titleAs="h4" className="mb-2" />
      <CardBody>
        <Text tone="muted" className="text-sm">
          {children}
        </Text>
      </CardBody>
    </Card>
  )
}

// Wskazówka numerowana — liczba w kółku po lewej, treść po prawej.
function Tip({ number, label, children }: { number: number; label: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <span
        aria-hidden="true"
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-creu-border bg-creu-surface-raised font-mono text-xs font-bold text-creu-fg"
      >
        {number}
      </span>
      <p className="text-creu-fg-muted">
        <strong className="font-medium text-creu-fg">{label}</strong> {children}
      </p>
    </div>
  )
}

// Nagłówek podsekcji (How to Play / Controls / …) — h3 z ikoną.
function SubHeading({
  icon: Icon,
  children,
}: {
  icon: typeof IconKeyboard
  children: ReactNode
}) {
  return (
    <div className="mb-4 flex items-center gap-2">
      <Icon aria-hidden="true" className="h-5 w-5 text-creu-fg-muted" />
      <Heading level={3} className="text-xl sm:text-2xl">
        {children}
      </Heading>
    </div>
  )
}

// Karta sterowania — tytuł z ikoną + opis z klawiszami (Kbd zamiast surowego <kbd>).
function ControlCard({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof IconKeyboard
  title: string
  children: ReactNode
}) {
  return (
    <Card variant="bordered" className="h-full">
      <CardBody>
        <SubHeading icon={Icon}>{title}</SubHeading>
        <Text tone="muted" className="text-sm">
          {children}
        </Text>
      </CardBody>
    </Card>
  )
}

/** Sekcja „How to Play" — akapit wprowadzający danej gry (treść 1:1). */
function HowToPlay({ children }: { children: ReactNode }) {
  return (
    <div>
      <SubHeading icon={IconBook}>How to Play</SubHeading>
      <Text tone="muted" className="max-w-3xl">
        {children}
      </Text>
    </div>
  )
}

/**
 * Game Guide — indeks (korekty ownera: strona na kilka ekranów). Panel CTA
 * prowadzi do guide'ów konkretnych gier (/game-guide/schools-out itd.); pełna
 * treść żyje na podstronach. Bez tagline — sama nazwa i przyciski.
 */
export function GameGuide() {
  // Meta per trasa (faza 10).
  usePageMeta(
    'Game Guide — Tips, Controls & Strategies',
    "Learn to play every CrystalPlatforms game — controls, mechanics and practical tips for School's Out!, Coin Collector and Sprint'n Survive!, all in one place.",
  )

  return (
    <ProductPageLayout
      icon={IconBook}
      title="Game Guide"
      cta={{
        heading: 'Guides',
        actions: [
          { label: "School's Out!", href: '/game-guide/schools-out', icon: IconDeviceGamepad2 },
          {
            label: 'Coin Collector',
            href: '/game-guide/coin-collector',
            icon: IconDeviceGamepad2,
            variant: 'bordered',
          },
          {
            label: "Sprint'n Survive!",
            href: '/game-guide/sprint-and-survive',
            icon: IconDeviceGamepad2,
            variant: 'bordered',
          },
        ],
      }}
    />
  )
}

/**
 * Podstrona guide'a jednej gry (korekty ownera): /game-guide/schools-out,
 * /game-guide/coin-collector, /game-guide/sprint-and-survive. Treść 1:1
 * przeniesiona z dawnej jednolitej strony guide'a; panel CTA „Play Now"
 * celuje w istniejącą trasę gry (precedent karty Wspólniaka — cel pochodzi
 * z kafelków na /products, nie jest wymyślony).
 */
export function GameGuidePage({ game }: { game: 'schools-out' | 'coin-collector' | 'sprint-and-survive' }) {
  // Meta per trasa (faza 10) — unikalny tytuł i opis dla każdej gry.
  const guideTitles: Record<typeof game, string> = {
    'schools-out': "School's Out! — How to Play & Win",
    'coin-collector': 'Coin Collector — How to Play & Win',
    'sprint-and-survive': "Sprint'n Survive! — How to Play & Win",
  }
  const guideDescriptions: Record<typeof game, string> = {
    'schools-out':
      "Controls, mechanics and practical tips for School's Out! — learn how to play, score points and beat your high score in this arcade game by CrystalPlatforms.",
    'coin-collector':
      'Controls, mechanics and practical tips for Coin Collector — learn how to play, score points and beat your high score in this arcade game by CrystalPlatforms.',
    'sprint-and-survive':
      "Controls, mechanics and practical tips for Sprint'n Survive! — learn how to play, score points and beat your high score in this arcade game by CrystalPlatforms.",
  }
  usePageMeta(guideTitles[game], guideDescriptions[game])

  if (game === 'schools-out') {
    return (
      <ProductPageLayout
        icon={IconDeviceGamepad2}
        title="School's Out!"
        cta={{
          heading: 'Play Now',
          actions: [{ label: "Play School's Out!", href: '/schools-out', icon: IconDeviceGamepad2 }],
        }}
        backHref="/game-guide"
        backLabel="Back to Game Guide"
      >
        <ProductSection index="01" title="How to Play">
          <HowToPlay>
            School&apos;s Out! is an exciting arcade-style game where you must survive the school
            day by jumping over obstacles and managing your energy. Master Morse code combos to
            bank bonus energy and achieve the highest score possible!
          </HowToPlay>
        </ProductSection>

        <ProductSection index="02" title="Basic Controls">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <ControlCard icon={IconSpace} title="Jump">
              Press <Kbd>Spacebar</Kbd> or tap the left side of the screen (on mobile) to jump
              over obstacles.
            </ControlCard>
            <ControlCard icon={IconBolt} title="Energy Management">
              Watch your energy bar carefully. Jumping consumes energy, so manage it wisely to
              survive longer.
            </ControlCard>
          </div>
        </ProductSection>

        <ProductSection index="03" title="Morse Code Combos">
          <Note variant="accent" title="Morse code combo system">
            <ul className="list-disc space-y-2 pl-5">
              <li>Mid-air, the game challenges you with a random letter and its Morse code</li>
              <li>
                Tap out the pattern with <Kbd>Enter</Kbd> — a quick tap is a dot (.), a longer
                hold is a dash (-)
              </li>
              <li>
                You have 10 seconds to enter the letter — a mistake resets the sequence
                you&apos;ve entered so far
              </li>
              <li>Success grants 5 seconds of zero energy drain: jump freely while it lasts!</li>
            </ul>
          </Note>
        </ProductSection>

        <ProductSection index="04" title="Tips for High Scores">
          <div className="space-y-3">
            <Tip number={1} label="Timing is everything:">
              Learn the patterns of obstacles and jump at the right moment to conserve energy.
            </Tip>
            <Tip number={2} label="Practice Morse code:">
              Clean combos mean longer stretches of free energy — and longer runs mean higher
              scores.
            </Tip>
            <Tip number={3} label="Survive as long as possible:">
              The longer you stay alive, the more points you accumulate. Try to set new personal
              records!
            </Tip>
          </div>
        </ProductSection>
      </ProductPageLayout>
    )
  }

  if (game === 'coin-collector') {
    return (
      <ProductPageLayout
        icon={IconDeviceGamepad2}
        title="Coin Collector"
        cta={{
          heading: 'Play Now',
          actions: [{ label: 'Play Coin Collector', href: '/coin-collector', icon: IconDeviceGamepad2 }],
        }}
        backHref="/game-guide"
        backLabel="Back to Game Guide"
      >
        <ProductSection index="01" title="How to Play">
          <HowToPlay>
            Coin Collector is a fast-paced lane-dodging survival game. Your character runs
            automatically across three lanes while coins and obstacles rain down from above.
            Survive as long as you can — the game speeds up every time your score climbs by
            another 100 points!
          </HowToPlay>
        </ProductSection>

        <ProductSection index="02" title="Controls">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <ControlCard icon={IconArrowLeft} title="Movement">
              Use the <Kbd>←</Kbd> and <Kbd>→</Kbd> arrow keys to switch lanes — your character
              runs on their own. Coin Collector is keyboard-only, so it&apos;s best on desktop.
            </ControlCard>
            <ControlCard icon={IconTrophy} title="Objective">
              Earn 10 points for every second you survive, catch falling coins as a bonus tally,
              and dodge everything else. One collision ends the run!
            </ControlCard>
          </div>
        </ProductSection>

        <ProductSection index="03" title="Gameplay Mechanics">
          <div className="space-y-4">
            <MechanicCard title="Three Lanes">
              Obstacles spawn on a steady timer and fall faster as your level rises — a new
              level every 100 points. Switch lanes early and keep your options open!
            </MechanicCard>
            <MechanicCard title="Coins &amp; Score">
              Coins add to your coin counter — a badge of honor shown on the game-over screen.
              Your real score ticks up by 10 every second you stay alive, so survival is always
              the priority.
            </MechanicCard>
            <MechanicCard title="One Hit, Game Over">
              There are no lives or checkpoints — a single collision ends your run. The
              game-over screen shows your score, coins and level, and you&apos;re one click away
              from another attempt.
            </MechanicCard>
          </div>
        </ProductSection>

        <ProductSection index="04" title="Pro Tips">
          <div className="space-y-3">
            <Tip number={1} label="Stay central:">
              The middle lane gives you the most room to react — switch lanes early instead of
              at the last moment.
            </Tip>
            <Tip number={2} label="Read the rhythm:">
              Obstacles arrive on a steady timer — learn the cadence instead of staring at each
              falling object.
            </Tip>
            <Tip number={3} label="Chase the next 100:">
              Every 100 points raises the level and the speed. Set short goals to stay focused
              through long runs.
            </Tip>
          </div>
        </ProductSection>
      </ProductPageLayout>
    )
  }

  return (
    <ProductPageLayout
      icon={IconDeviceGamepad2}
      title="Sprint'n Survive!"
      cta={{
        heading: 'Play Now',
        actions: [{ label: "Play Sprint'n Survive!", href: '/sprint-and-survive', icon: IconDeviceGamepad2 }],
      }}
      backHref="/game-guide"
      backLabel="Back to Game Guide"
    >
      <ProductSection index="01" title="How to Play">
        <HowToPlay>
          Sprint&apos;n Survive! is a retro runner with a real finish line: 1000 meters of
          neon-lit track stand between you and victory. Your runner moves forward
          automatically — your job is altitude. Jump the red pillars, fine-tune your height in
          the air, and don&apos;t touch anything!
        </HowToPlay>
      </ProductSection>

      <ProductSection index="02" title="Controls">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <ControlCard icon={IconSpace} title="Jump">
            Press <Kbd>Space</Kbd> to jump — but only from the ground. Time it against the
            pillars!
          </ControlCard>
          <ControlCard icon={IconBolt} title="Mid-Air Control">
            Use <Kbd>↑</Kbd> / <Kbd>↓</Kbd> to adjust your height while airborne — perfect for
            squeezing over tall pillars.
          </ControlCard>
        </div>
        <Text tone="muted" className="mt-4 text-sm opacity-70">
          Sprint&apos;n Survive! is keyboard-only — best played on desktop.
        </Text>
      </ProductSection>

      <ProductSection index="03" title="Gameplay Mechanics">
        <div className="space-y-4">
          <MechanicCard title="1000 Meters to Glory">
            The distance counter counts down from 1000 as you sprint. Survive to zero and the
            victory screen is yours — a perfect run takes about two and a half minutes.
          </MechanicCard>
          <MechanicCard title="Points for Clean Movement">
            Every pillar you clear adds +10 points, awarded automatically as it disappears
            behind you. There&apos;s nothing to collect — just clean, obstacle-free running.
          </MechanicCard>
          <MechanicCard title="One Hit and It's Over">
            Touch a pillar once and the run ends immediately — your final score shows on the
            screen. Retro extras included: UI in English, Polish or Chinese, and four
            chiptune-style tracks.
          </MechanicCard>
        </div>
      </ProductSection>
    </ProductPageLayout>
  )
}
