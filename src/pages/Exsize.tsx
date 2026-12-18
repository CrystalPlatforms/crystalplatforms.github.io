import type { ReactNode } from 'react'
import {
  IconBolt,
  IconBrandGoogle,
  IconCalendar,
  IconChartHistogram,
  IconCircleCheck,
  IconClipboardList,
  IconCrown,
  IconExternalLink,
  IconGift,
  IconShield,
  IconSparkles,
  IconStar,
  IconTarget,
  IconTrophy,
  IconUsers,
  IconWifiOff,
} from '@tabler/icons-react'
import { Card, CardBody, CardHeader, Text } from '@crystalplatforms/creu'
import { ProductPageLayout, ProductSection } from '../components/products/ProductPageLayout'
import { usePageMeta } from '../hooks/usePageMeta'

// Pozycja na liście (Free / SizePass / Privacy) — ikona + jeden wiersz tekstu.
function CheckItem({ children }: { children: string }) {
  return (
    <li className="flex items-start gap-3">
      <IconCircleCheck aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-creu-fg-muted" />
      <Text>{children}</Text>
    </li>
  )
}

// Wiersz „ikona + tytuł + opis" — lista na tle sekcji, bez karty-karty.
function FeatureRow({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof IconTarget
  title: string
  children: ReactNode
}) {
  return (
    <div className="flex items-start gap-3">
      <Icon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-creu-fg-muted" />
      <div>
        <p className="font-medium text-creu-fg">{title}</p>
        <Text tone="muted" className="text-sm">
          {children}
        </Text>
      </div>
    </div>
  )
}

/**
 * ExSize w szacie Creu (faza podstron produktowych — issues #102/#103).
 * Treść i cele linków 1:1 jak przed fazą; jedyna CTA prowadzi do
 * https://exsize.pages.dev (jak wcześniej). Układ: hero w splicie z panelem
 * akcji po prawej, sekcje z lewymi nagłówkami.
 */
export function Exsize() {
  // Meta per trasa (faza 10).
  usePageMeta(
    'ExSize — Gamified Family Chore Tracker',
    'ExSize turns chores into a game — parents assign tasks, kids earn ExBucks, shop for avatar items and climb the family leaderboards in this installable PWA.',
  )

  return (
    <ProductPageLayout
      logoDark="/images/logos/exsize-icon.png"
      logoLight="/images/logos/exsize-icon-light.png"
      title="ExSize"
      tagline="Family task management with gamification — assign chores, earn ExBucks, climb the leaderboards and customize your avatar. Works offline as an installable PWA."
      cta={{
        heading: 'Start Managing Family Tasks Today',
        description:
          'Help your children build responsibility through a fun, game-like experience.',
        actions: [
          {
            label: 'Open ExSize',
            href: 'https://exsize.pages.dev',
            icon: IconExternalLink,
          },
        ],
      }}
    >
      {/* How It Works */}
      <ProductSection index="01" title="How It Works">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconClipboardList aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="Parents Assign Tasks"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                Create one-time or weekly tasks with ExBucks rewards. Assign them to specific
                children in your family.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconCircleCheck aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="Children Complete Tasks"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                Kids mark tasks as done. Parents review and approve. Approved tasks earn ExBucks —
                the virtual currency.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconGift aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="ExBucks & Rewards"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                Children spend earned ExBucks in the reward shop. Browse, purchase, and enjoy — no
                parent approval needed.
              </Text>
            </CardBody>
          </Card>
        </div>
      </ProductSection>

      {/* Key Features */}
      <ProductSection index="02" title="Key Features">
        <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
          <FeatureRow icon={IconTarget} title="Task Lifecycle">
            Create, assign, complete, approve or reject — full task state machine with parent
            oversight.
          </FeatureRow>
          <FeatureRow icon={IconCalendar} title="Weekly Plans">
            Assign tasks to specific days of the week. Children see their plan organized by day.
          </FeatureRow>
          <FeatureRow icon={IconBolt} title="ExBucks Economy">
            Virtual currency earned through tasks. Full transaction ledger with earned, spent, and
            penalty records.
          </FeatureRow>
          <FeatureRow icon={IconGift} title="Reward Shop">
            Admin-managed catalog with fixed prices. Children purchase rewards instantly with
            ExBucks.
          </FeatureRow>
          <FeatureRow icon={IconTrophy} title="50 Levels & XP">
            Progressive level system. XP equals ExBucks earned. Unlock titles and badges as you
            level up.
          </FeatureRow>
          <FeatureRow icon={IconSparkles} title="Streaks & Badges">
            Track consecutive days of 100% task completion. Earn badges at level milestones.
          </FeatureRow>
          <FeatureRow icon={IconChartHistogram} title="Parent Dashboard">
            Per-child statistics, weekly overview, task completion trends, and ExBucks tracking.
          </FeatureRow>
          <FeatureRow icon={IconStar} title="Player Profiles">
            Game-like profile pages with level, XP, streaks, badges, and transaction history.
          </FeatureRow>
          <FeatureRow icon={IconTrophy} title="Leaderboards">
            Climb the global ranking from day one — SizePass adds the family leaderboard to
            compete with siblings.
          </FeatureRow>
          <FeatureRow icon={IconSparkles} title="Avatar Shop">
            Spend earned ExBucks on cosmetic avatar items and give your profile a personal touch.
          </FeatureRow>
          <FeatureRow icon={IconWifiOff} title="Installable PWA">
            Install on any device, use it offline, and get push reminders about due tasks.
          </FeatureRow>
          <FeatureRow icon={IconBrandGoogle} title="Google Login & AI-Ready">
            Sign in with Google (role picker included), and the built-in MCP server lets AI
            assistants manage the family to-do list.
          </FeatureRow>
        </div>
      </ProductSection>

      {/* Free vs SizePass — płatny plan wyróżniony podniesioną kartą */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Card variant="bordered" className="h-full">
          <CardHeader
            leading={<IconUsers aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
            title="Free"
            titleAs="h2"
            className="mb-4"
          />
          <CardBody>
            <ul className="space-y-3">
              <CheckItem>Up to 2 parents + 1 child</CheckItem>
              <CheckItem>Full task lifecycle</CheckItem>
              <CheckItem>ExBucks economy &amp; reward shop</CheckItem>
              <CheckItem>Levels, XP &amp; streaks</CheckItem>
              <CheckItem>1 Freemium badge</CheckItem>
            </ul>
          </CardBody>
        </Card>
        <Card variant="raised" className="h-full">
          <CardHeader
            leading={<IconCrown aria-hidden="true" className="h-6 w-6 text-creu-accent" />}
            title="SizePass"
            titleAs="h2"
            className="mb-4"
          />
          <CardBody>
            <ul className="space-y-3">
              <CheckItem>Unlimited family members</CheckItem>
              <CheckItem>Photo proof of task completion</CheckItem>
              <CheckItem>Premium badges at level milestones</CheckItem>
              <CheckItem>Sibling leaderboard</CheckItem>
              <CheckItem>Advanced parent statistics</CheckItem>
            </ul>
          </CardBody>
        </Card>
      </div>

      {/* Privacy & Safety */}
      <ProductSection index="03" title="Privacy & Safety">
        <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
          <FeatureRow icon={IconShield} title="GDPR Compliant">
            Full account deletion with cascading data removal. Special handling for minors under
            16.
          </FeatureRow>
          <FeatureRow icon={IconUsers} title="No Public Child Profiles">
            Child profiles are visible only to the child and their parents. No inter-family
            communication.
          </FeatureRow>
          <FeatureRow icon={IconBolt} title="No Pay-to-Win">
            ExBucks cannot be purchased with real money. Cannot be traded between children. No
            ads.
          </FeatureRow>
        </div>
      </ProductSection>
    </ProductPageLayout>
  )
}
