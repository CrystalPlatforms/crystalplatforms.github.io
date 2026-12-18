import type { ReactNode } from 'react'
import {
  IconActivity,
  IconAppWindow,
  IconBell,
  IconBoxMultiple,
  IconBrandApple,
  IconCircleCheck,
  IconCode,
  IconCpu,
  IconDownload,
  IconExternalLink,
  IconHistory,
  IconLayoutColumns,
  IconLayoutGrid,
  IconPlug,
  IconServer,
  IconSparkles,
  IconTerminal,
  IconTerminal2,
} from '@tabler/icons-react'
import { Card, CardBody, CardHeader, Heading, Text } from '@crystalplatforms/creu'
import { ProductPageLayout, ProductSection } from '../components/products/ProductPageLayout'
import { usePageMeta } from '../hooks/usePageMeta'

const REPO = 'https://github.com/CrystalPlatforms/umux'

// Wiersz „ikona + tytuł + opis" — lista na tle sekcji, bez karty-karty.
function FeatureRow({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof IconCpu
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
 * umux w szacie Creu (faza podstron produktowych — issue #103).
 * Treść i cele linków 1:1 jak przed fazą: trzy przyciski pobierania prowadzą
 * do GitHub Releases (najnowszy release), przycisk GitHub do repozytorium.
 */
export function Umux() {
  // Meta per trasa (faza 10).
  usePageMeta(
    'umux — Terminal Workspace Manager',
    'umux is an open-source terminal workspace manager with persistent sessions, tabs and split panels, SSH, agent status and notifications when tasks finish.',
  )

  return (
    <ProductPageLayout
      logoDark="/images/logos/umux-icon-trans.png"
      logoLight="/images/logos/umux-icon-light-trans.png"
      title="umux"
      tagline="An open-source terminal workspace manager for Linux, macOS and Windows. Organize terminals into persistent project workspaces, split panels, and get notified when long-running AI CLI tasks finish."
      cta={{
        heading: 'Download umux',
        description:
          'v1.9.1 is out — free and open-source, no sign-up. The links below always point to the latest release on GitHub.',
        actions: [
          {
            label: 'Linux (.deb)',
            href: 'https://github.com/CrystalPlatforms/umux/releases/latest/download/umux_amd64.deb',
            icon: IconDownload,
          },
          {
            label: 'macOS (.dmg)',
            href: 'https://github.com/CrystalPlatforms/umux/releases/latest/download/umux_universal.dmg',
            icon: IconBrandApple,
            variant: 'bordered',
          },
          {
            label: 'Windows (.exe)',
            href: 'https://github.com/CrystalPlatforms/umux/releases/latest/download/umux_x64-setup.exe',
            icon: IconAppWindow,
            variant: 'bordered',
          },
        ],
        footnote: (
          <Text tone="muted" className="text-sm">
            Builds are unsigned — macOS may ask you to right-click → Open on first launch, and
            Windows SmartScreen may show a one-time warning. This is normal for open-source apps.
            Also available for Linux:{' '}
            <a
              href="https://github.com/CrystalPlatforms/umux/releases/latest"
              target="_blank"
              rel="noopener noreferrer"
              className="underline transition-colors hover:text-creu-fg"
            >
              .AppImage and .rpm on the Releases page
            </a>
            .
          </Text>
        ),
      }}
    >
      {/* Follow the development — poziomy pas: treść po lewej, akcja po prawej */}
      <Card variant="bordered">
        <CardBody className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
          <div>
            <Heading level={2} className="text-xl sm:text-2xl">
              Follow the development
            </Heading>
            <Text tone="muted" className="mt-1">
              Open-source — built with Tauri v2 (Rust) + React + TypeScript.
            </Text>
          </div>
          <a
            href={REPO}
            target="_blank"
            rel="noopener noreferrer"
            className="creu-button creu-button--accent h-12 px-8"
          >
            View on GitHub
            <IconExternalLink aria-hidden="true" className="h-4 w-4" />
          </a>
        </CardBody>
      </Card>

      {/* Core Features */}
      <ProductSection index="01" title="Core Features">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconLayoutGrid aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="Project Workspaces"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                Group terminals into named workspaces — one per project. Create, rename, pin and
                reorder them, switch context without losing your shells, and everything persists
                across restarts.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconLayoutColumns aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="Tabs & Split Panels"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                Tabs per workspace with resizable split panels — keep a build, a log tail, and a
                server side by side. Pane zoom expands one panel fullscreen and restores the prior
                layout when you zoom back out.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconBell aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="AI CLI Notifications"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                When AI tools like Claude Code, Codex, Gemini CLI or Aider signal task completion,
                umux fires a native desktop notification — step away without babysitting long
                tasks.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconActivity aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="Agent Status"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                A live indicator on every panel shows whether your AI agent is working, needs your
                attention, or is idle — see what&apos;s going on at a glance.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconPlug aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="SSH Panels"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                Open a panel connected to a remote machine over SSH using your local agent and keys
                (Linux &amp; macOS, Windows coming in v2.0). Remote panels behave just like local
                ones.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconHistory aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="Session Restore"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                Close the app, come back tomorrow — umux reopens your workspaces, panels, layout,
                working directories and shells exactly where you left off.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconServer aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="Storestation"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                The optional daemon keeps sessions alive after the window closes — umux attach
                drops you straight back into your running terminals. umux Core can even keep the
                machine awake while agents work.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconTerminal2 aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="Live CLI"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                Drive the running app from your terminal over a local socket — send keys to tabs,
                check updates, and give AI agents a machine-readable map of every command with umux
                agent-context.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconTerminal aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="umux Terminal"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                The same workspaces, tabs and unlimited panes as a full-screen terminal UI. Run umux
                --term inside any terminal, over SSH, or headless — rendered in pure Rust with full
                mouse support, the same agent statuses, and nothing extra to install.
              </Text>
            </CardBody>
          </Card>
        </div>
      </ProductSection>

      {/* Built With */}
      <ProductSection index="02" title="Built With">
        <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
          <FeatureRow icon={IconCpu} title="Rust + Tauri v2">
            Native desktop app. Owns PTYs, SSH connections, the OSC parser, and the notification
            bridge.
          </FeatureRow>
          <FeatureRow icon={IconCode} title="React + TypeScript">
            Frontend rendering the terminal surface and the workspace/pane UI.
          </FeatureRow>
          <FeatureRow icon={IconBoxMultiple} title="Linux, macOS & Windows">
            One app for every OS — Linux (Ubuntu/Wayland, .deb/.AppImage/.rpm), macOS 11+
            (universal .dmg), Windows 10+ (.exe).
          </FeatureRow>
          <FeatureRow icon={IconSparkles} title="Open Source">
            Free to use and contribute to on GitHub.
          </FeatureRow>
        </div>
      </ProductSection>

      {/* Built For */}
      <ProductSection index="03" title="Built For">
        <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-3">
          <FeatureRow icon={IconCircleCheck} title="Power Users">
            Tame dozens of scattered terminal windows.
          </FeatureRow>
          <FeatureRow icon={IconCircleCheck} title="Developers">
            One workspace per project, persistent across restarts.
          </FeatureRow>
          <FeatureRow icon={IconCircleCheck} title="AI Coders">
            Get notified the moment an AI CLI task finishes.
          </FeatureRow>
        </div>
      </ProductSection>
    </ProductPageLayout>
  )
}
