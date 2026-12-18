import {
  IconCalendar,
  IconCamera,
  IconCircleCheck,
  IconHeart,
  IconKey,
  IconLayoutDashboard,
  IconMessageCircle,
  IconMessages,
  IconPhoto,
  IconRobot,
  IconSearch,
  IconShield,
} from '@tabler/icons-react'
import { Badge, Card, CardBody, CardHeader, Text } from '@crystalplatforms/creu'
import { ProductPageLayout, ProductSection } from '../components/products/ProductPageLayout'
import { usePageMeta } from '../hooks/usePageMeta'

// Pozycja na liście — ikona + jeden wiersz tekstu.
function CheckItem({ children }: { children: string }) {
  return (
    <li className="flex items-start gap-3">
      <IconCircleCheck aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-creu-fg-muted" />
      <Text>{children}</Text>
    </li>
  )
}

const tags = [
  'One family',
  'One private space',
  'No public access',
  'No external users',
  'Passwordless',
  'Real-time chat',
]

/**
 * Wspólniak w szacie Creu (faza podstron produktowych — issues #102/#103).
 * Treść 1:1 jak przed fazą. Karta CTA to nowy element szkieletu — cel
 * https://wspolniak.com pochodzi z kafelka na /products (openLink).
 * Do akceptacji HITL.
 */
export function Wspolniak() {
  // Meta per trasa (faza 10).
  usePageMeta(
    'Wspolniak — Private Family Social App',
    'Wspolniak is a private, invite-only family social app in Polish — photo feed, albums, calendar reminders and real-time chat, self-hosted on your Workers.',
  )

  return (
    <ProductPageLayout
      // Uwaga na nazwy plików: w „…light-trans.webp" znak jest BIAŁY (mierzone
      // przez ffmpeg), więc czytelny na ciemnym motywie; „…trans.webp" ma znak
      // ciemny — na jasny motyw. Mapa idzie wg kontrastu, nie wg nazwy.
      logoDark="/images/logos/wspolniak-icon-light-trans.webp"
      logoLight="/images/logos/wspolniak-icon-trans.webp"
      title="Wspólniak"
      tagline="A private digital family home — share memories, chat in real time, and plan family events in one closed, invite-only space."
      cta={{
        heading: 'Open Wspolniak',
        description: 'Your family space lives at wspolniak.com.',
        actions: [{ label: 'Open Wspolniak', href: 'https://wspolniak.com' }],
      }}
    >
      {/* What is Wspólniak */}
      <Card variant="bordered">
        <CardHeader title="Your Family's Private Space" titleAs="h2" />
        <CardBody>
          <Text tone="muted" className="max-w-2xl">
            Wspólniak replaces sending photos individually across messengers by providing one
            shared digital family space. No public access, no external users, no algorithms.
          </Text>
          <div className="mt-6 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Badge key={tag} variant="neutral">
                {tag}
              </Badge>
            ))}
          </div>
        </CardBody>
      </Card>

      {/* Core Features */}
      <ProductSection index="01" title="Core Features">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconLayoutDashboard aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="Feed"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                Chronological feed with text and photo posts — react, comment, pin the important
                ones. iPhone HEIC photos convert automatically. The main screen of the app.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconPhoto aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="Albums"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                Long-term memory storage. Albums never expire. Everyone can create them, add images
                with titles, and download whole albums as a ZIP.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconCalendar aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="Family Calendar"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                Plan family events — meetings, birthdays, trips. A daily reminder worker posts
                upcoming events straight to the feed (Polish holidays optional).
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconMessages aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="Real-Time Chat"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                One live family chat built on Cloudflare Durable Objects — messages arrive
                instantly, with attachments and emoji reactions on every bubble.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconMessageCircle aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="Comments & Reactions"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                React to posts and chat messages with emoji. Leave comments under any post —
                everything visible to the whole family.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconSearch aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="Search"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                Search across posts, albums, and events to quickly find any memory or information.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconRobot aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="AL — AI Assistant"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                Meet AL, the built-in assistant: pick a model, get streaming answers, search the
                family feed and export conversations — without leaving the app.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconKey aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="Passwordless & PWA"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                No passwords — family joins with magic-link invites. Install as a PWA with push
                notifications, or use the native Android shell.
              </Text>
            </CardBody>
          </Card>
        </div>
      </ProductSection>

      {/* How It Works */}
      <ProductSection index="02" title="How It Works">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div>
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-creu-border bg-creu-surface-raised shadow-[var(--creu-raise)]">
              <IconKey aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />
            </div>
            <p className="font-medium text-creu-fg">Magic-Link Invites</p>
            <Text tone="muted" className="mt-1 text-sm">
              No passwords, no public sign-up. The admin invites family members with magic links
              and manages the space.
            </Text>
          </div>
          <div>
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-creu-border bg-creu-surface-raised shadow-[var(--creu-raise)]">
              <IconCamera aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />
            </div>
            <p className="font-medium text-creu-fg">Share Memories</p>
            <Text tone="muted" className="mt-1 text-sm">
              Upload photos, write updates, and create albums. Everything stays in one place.
            </Text>
          </div>
          <div>
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-creu-border bg-creu-surface-raised shadow-[var(--creu-raise)]">
              <IconHeart aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />
            </div>
            <p className="font-medium text-creu-fg">React &amp; Comment</p>
            <Text tone="muted" className="mt-1 text-sm">
              Leave reactions and comments. Stay connected with your family in a calm, private
              environment.
            </Text>
          </div>
        </div>
      </ProductSection>

      {/* Privacy First / Simple by Design */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Card variant="bordered" className="h-full">
          <CardHeader
            leading={<IconShield aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
            title="Privacy First"
            titleAs="h2"
            className="mb-4"
          />
          <CardBody>
            <ul className="space-y-3">
              <CheckItem>Fully private environment</CheckItem>
              <CheckItem>No advertising or external tracking</CheckItem>
              <CheckItem>Admin-managed accounts only</CheckItem>
              <CheckItem>Self-hosted — your data stays on your own Cloudflare account</CheckItem>
              <CheckItem>Albums are permanent</CheckItem>
            </ul>
          </CardBody>
        </Card>
        <Card variant="bordered" className="h-full">
          <CardHeader
            leading={<IconLayoutDashboard aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
            title="Simple by Design"
            titleAs="h2"
            className="mb-4"
          />
          <CardBody>
            <ul className="space-y-3">
              <CheckItem>Minimal, clean interface</CheckItem>
              <CheckItem>No algorithmic feed</CheckItem>
              <CheckItem>Predictable navigation</CheckItem>
              <CheckItem>Mobile-first, works on slow internet</CheckItem>
              <CheckItem>Designed for all ages</CheckItem>
            </ul>
          </CardBody>
        </Card>
      </div>
    </ProductPageLayout>
  )
}
