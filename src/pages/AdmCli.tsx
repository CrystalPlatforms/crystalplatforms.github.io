import type { ReactNode } from 'react'
import {
  IconBolt,
  IconCircleCheck,
  IconExternalLink,
  IconGitFork,
  IconKey,
  IconPackage,
  IconSettings,
  IconShield,
  IconTerminal,
} from '@tabler/icons-react'
import { Card, CardBody, CardHeader, CodeBlock, Snippet, Text } from '@crystalplatforms/creu'
import { ProductPageLayout, ProductSection } from '../components/products/ProductPageLayout'
import { usePageMeta } from '../hooks/usePageMeta'

// Wiersz „ikona + tytuł + opis" — lista na tle sekcji, bez karty-karty.
function FeatureRow({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof IconBolt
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
 * ADM-CLI w szacie Creu (faza podstron produktowych — issues #102/#103).
 * Treść przepisana z README repo ADM-CLI (2026-12-18): strona opisywała
 * fikcyjnego asystenta AI („no AI" wg README) i wycofane kanały npm/Homebrew —
 * wszystko zastąpione faktycznym zachowaniem (instalator środowiska,
 * instalatory curl/PowerShell, pakiety .deb/.rpm, komendy adm). Cele linków
 * 1:1 (CTA → repozytorium ADM-CLI).
 */
export function AdmCli() {
  // Meta per trasa (faza 10).
  usePageMeta(
    'ADM-CLI — Developer Environment Installer',
    'ADM-CLI sets up a fresh dev machine in minutes: one command, an interactive wizard that installs your tools the right way for your system. No Node.js needed.',
  )

  return (
    <ProductPageLayout
      logoDark="/images/logos/adm-icon.png"
      logoLight="/images/logos/adm-icon-light.png"
      title="ADM-CLI"
      tagline={
        <>
          A lightweight command-line environment installer for developers — run{' '}
          <Snippet>adm</Snippet> on a fresh machine, pick tool categories in an interactive
          wizard, and get your dev environment ready in minutes on macOS, Linux, and Windows.
        </>
      }
      cta={{
        heading: 'Get Started with ADM-CLI',
        description: 'Install in seconds, set up your dev environment in minutes.',
        actions: [
          {
            label: 'View on GitHub',
            href: 'https://github.com/CrystalPlatforms/ADM-CLI',
            icon: IconExternalLink,
          },
        ],
      }}
    >
      {/* Installation */}
      <ProductSection index="01" title="Installation">
        <Text tone="muted" className="max-w-2xl">
          No <span className="font-medium text-creu-fg">Node.js</span> required — every channel
          ships a portable bundle that includes its own private Node runtime.
        </Text>
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <Card variant="bordered">
            <CardHeader
              leading={<IconTerminal aria-hidden="true" className="h-5 w-5 text-creu-fg-muted" />}
              title="macOS / Linux (curl)"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <CodeBlock>
                curl -fsSL https://raw.githubusercontent.com/CrystalPlatforms/ADM-CLI/main/scripts/installer.sh | sh
              </CodeBlock>
            </CardBody>
          </Card>
          <Card variant="bordered">
            <CardHeader
              leading={<IconTerminal aria-hidden="true" className="h-5 w-5 text-creu-fg-muted" />}
              title="Windows (PowerShell)"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <CodeBlock>
                irm https://raw.githubusercontent.com/CrystalPlatforms/ADM-CLI/main/scripts/install.ps1 | iex
              </CodeBlock>
            </CardBody>
          </Card>
          <Card variant="bordered">
            <CardHeader
              leading={<IconPackage aria-hidden="true" className="h-5 w-5 text-creu-fg-muted" />}
              title="Linux packages (.deb / .rpm)"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <CodeBlock>{`# Every GitHub Release ships native packages:
# adm_<version>_<arch>.deb  /  adm_<version>_<arch>.rpm`}</CodeBlock>
            </CardBody>
          </Card>
          {/* Launch — pełna szerokość w siatce instalatorów */}
          <Card variant="bordered" className="md:col-span-2">
            <CardHeader
              leading={<IconTerminal aria-hidden="true" className="h-5 w-5 text-creu-fg-muted" />}
              title="Launch the wizard"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <CodeBlock>$ adm # Pick tool categories, install, get a ✓/✗ report</CodeBlock>
            </CardBody>
          </Card>
        </div>
      </ProductSection>

      {/* Core Features */}
      <ProductSection index="02" title="Core Features">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconSettings aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="One-Command Setup"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                Run <Snippet>adm</Snippet> on a fresh machine and pick tool categories in an
                interactive wizard — all categories on one screen. From hours to minutes.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconCircleCheck aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="Installed the Right Way"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                ADM detects your distribution, package manager, architecture and shell, installs
                each tool natively, and finishes with a ✓/✗ report.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconBolt aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="No Node.js Needed"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                The portable bundle carries its own private Node runtime — your system stays
                clean, and no sudo is required.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconTerminal aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="Tool Browser"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                <Snippet>adm tools</Snippet> lists installed tools in a full-screen view;{' '}
                <Snippet>adm tools install git</Snippet> adds a single tool without prompts.
              </Text>
            </CardBody>
          </Card>
        </div>
      </ProductSection>

      {/* How It Works */}
      <ProductSection index="03" title="How It Works">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconPackage aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="1. Install"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                <Snippet>curl | sh</Snippet>, PowerShell, or a native .deb/.rpm — one step and
                ADM is ready.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconSettings aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="2. Setup"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                The interactive wizard installs your chosen tool categories the native way for
                your system — and shows a ✓/✗ report when done.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconShield aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="3. Maintain"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                <Snippet>adm upgrade</Snippet> keeps ADM current;{' '}
                <Snippet>adm uninstall</Snippet> removes everything cleanly.
              </Text>
            </CardBody>
          </Card>
        </div>
      </ProductSection>

      {/* What's Inside */}
      <ProductSection index="04" title="What's Inside">
        <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
          <FeatureRow icon={IconGitFork} title="Dotfiles Sync">
            <Snippet>adm dotfiles sync</Snippet> restores your config from a git repo straight
            into your home directory.
          </FeatureRow>
          <FeatureRow icon={IconTerminal} title="Shell Completion">
            Tab completion for bash, zsh and fish — wired automatically for PowerShell on
            Windows.
          </FeatureRow>
          <FeatureRow icon={IconSettings} title="Scriptable Config">
            <Snippet>adm config --json</Snippet> prints the config directory and detected
            environment, machine-readable.
          </FeatureRow>
          <FeatureRow icon={IconPackage} title="Native Linux Packages">
            Every release ships .deb and .rpm files wrapping the same portable bundle.
          </FeatureRow>
          <FeatureRow icon={IconKey} title="No Admin Rights">
            Installs into your home directory (or %LOCALAPPDATA% on Windows) — no sudo, no
            system-wide changes.
          </FeatureRow>
          <FeatureRow icon={IconShield} title="Clean Uninstall">
            <Snippet>adm uninstall</Snippet> removes everything cleanly — no leftover files.
          </FeatureRow>
        </div>
      </ProductSection>

      {/* Commands Preview */}
      <ProductSection index="05" title="Commands Preview">
        <Card variant="bordered">
          <CardBody>
            <CodeBlock>{`$ adm                  # Interactive setup wizard
$ adm tools            # Browse installed tools
$ adm tools install git  # Install one tool, no prompts
$ adm dotfiles sync    # Sync dotfiles from a git repo
$ adm config --json    # Config dir + detected environment
$ adm upgrade          # Self-update
$ adm uninstall        # Remove everything cleanly`}</CodeBlock>
          </CardBody>
        </Card>
      </ProductSection>

      {/* Built For */}
      <ProductSection index="06" title="Built For">
        <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-3">
          <FeatureRow icon={IconCircleCheck} title="New Team Members">
            Set up a dev machine in minutes — no tribal knowledge required.
          </FeatureRow>
          <FeatureRow icon={IconCircleCheck} title="Experienced Devs">
            Skip manual installs and get a ✓/✗ report of what&apos;s actually on the machine.
          </FeatureRow>
          <FeatureRow icon={IconCircleCheck} title="Team Leads">
            Standardize tool setup across the whole team with one command.
          </FeatureRow>
        </div>
      </ProductSection>
    </ProductPageLayout>
  )
}
