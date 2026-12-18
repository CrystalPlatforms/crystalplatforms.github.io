import type { ReactNode } from 'react'
import {
  IconAlertTriangle,
  IconBooks,
  IconBrandApple,
  IconBrandGithub,
  IconBrandWindows,
  IconCode,
  IconCpu,
  IconDatabase,
  IconDownload,
  IconExternalLink,
  IconMessageChatbot,
  IconRobot,
  IconShield,
  IconShieldLock,
  IconSparkles,
} from '@tabler/icons-react'
import { Card, CardBody, CardHeader, Heading, Text } from '@crystalplatforms/creu'
import { ProductPageLayout, ProductSection } from '../components/products/ProductPageLayout'
import { usePageMeta } from '../hooks/usePageMeta'

const REPO = 'https://github.com/CrystalPlatforms/klepai'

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
 * klepai w szacie Creu (faza podstron produktowych — issue #103).
 * Treść i cele linków 1:1 jak przed fazą: przyciski pobierania → GitHub
 * Releases, stopka z linkiem do klepai.pages.dev, GitHub → repozytorium.
 */
export function Klepai() {
  // Meta per trasa (faza 10).
  usePageMeta(
    'Klepai — Self-Hosted LLM Chat App',
    'Klepai is a private, self-hosted LLM manager — a desktop chat app that talks to your own model servers, with agent mode, a skill library and everything local.',
  )

  return (
    <ProductPageLayout
      logoDark="/images/logos/klepai-icon-trans.png"
      logoLight="/images/logos/klepai-icon-light-trans.png"
      title="Klepai"
      tagline="A private, self-hosted LLM manager: a desktop chat app for Linux, macOS and Windows that connects to your own model servers over the LAN. Ollama first-class, coding agents in the same window, everything local."
      cta={{
        heading: 'Download klepai',
        description:
          'Beta v0.1.2 is out — free and open-source, no accounts, no telemetry. The links below always point to the latest release on GitHub.',
        actions: [
          {
            label: 'Linux (.AppImage)',
            href: 'https://github.com/CrystalPlatforms/klepai/releases/latest/download/klepai_amd64.AppImage',
            icon: IconDownload,
          },
          {
            label: 'macOS (.dmg, Apple Silicon)',
            href: 'https://github.com/CrystalPlatforms/klepai/releases/latest/download/klepai-macos.dmg',
            icon: IconBrandApple,
            variant: 'bordered',
          },
          {
            label: 'Windows (.exe)',
            href: 'https://github.com/CrystalPlatforms/klepai/releases/latest/download/klepai_x64-setup.exe',
            icon: IconBrandWindows,
            variant: 'bordered',
          },
        ],
        footnote: (
          <Text tone="muted" className="text-sm">
            Beta software — things may change quickly. Project page:{' '}
            <a
              href="https://klepai.pages.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="underline transition-colors hover:text-creu-fg"
            >
              klepai.pages.dev
            </a>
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
              Open-source — built with Tauri v2 (Rust) + React + TypeScript. MIT licensed.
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
              leading={<IconRobot aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="Ollama First-Class"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                Chat with the models you host — Ollama as a first-class citizen, plus any
                OpenAI-compatible endpoint on your network. Your servers, your models, your rules.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconMessageChatbot aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="Rich Chat"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                Streaming answers with full markdown, syntax-highlighted code blocks and thinking
                blocks — a native-feeling chat experience for your own models.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconSparkles aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="Agent Mode"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                Let your server models code in a project folder through built-in tools — with
                Claude Code and Codex CLI available as ready-made extra brains in the same window.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconBooks aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="Skill Library"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                Import .skill packages or plain Markdown files and invoke them from the / palette
                in any mode — reusable prompts that live locally with your chats.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconShieldLock aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="Permission Gates"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                Agents ask before they act — approve an action once, for the conversation, or
                forever. No surprise file edits.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconAlertTriangle aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="Unrestricted Mode"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                A third per-conversation mode beside Natural and Agent: the agent runs every action
                with zero confirmation dialogs, guarded by a warning on entry and shown in red, so
                it is never mistaken for ordinary Agent.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconShield aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="Everything Local"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                Conversations live in a local SQLite database. No accounts, no telemetry, no cloud
                — your chats never leave your machine.
              </Text>
            </CardBody>
          </Card>
        </div>
      </ProductSection>

      {/* Built With */}
      <ProductSection index="02" title="Built With">
        <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
          <FeatureRow icon={IconCpu} title="Rust + Tauri v2">
            Native desktop app for Linux, macOS and Windows, with signature-verified update
            bundles.
          </FeatureRow>
          <FeatureRow icon={IconCode} title="React + TypeScript">
            The chat interface, agent mode UI and model server management.
          </FeatureRow>
          <FeatureRow icon={IconDatabase} title="Local SQLite">
            All chat history stored locally — portable, private, easy to back up.
          </FeatureRow>
          <FeatureRow icon={IconBrandGithub} title="Open Source (MIT)">
            Free to use, self-host and contribute to on GitHub.
          </FeatureRow>
        </div>
      </ProductSection>
    </ProductPageLayout>
  )
}
