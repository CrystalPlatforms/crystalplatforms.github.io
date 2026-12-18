import type { ReactNode } from 'react'
import {
  IconBolt,
  IconCircleCheck,
  IconExternalLink,
  IconGitBranch,
  IconGitFork,
  IconKey,
  IconPackage,
  IconPlug,
  IconRobot,
  IconSettings,
  IconShield,
  IconSparkles,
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
 * Treść i cele linków 1:1 jak przed fazą (CTA → repozytorium ADM-CLI).
 * Ikona w nagłówku to nowy element szkieletu — do akceptacji HITL.
 */
export function AdmCli() {
  // Meta per trasa (faza 10).
  usePageMeta(
    'ADM-CLI — AI Assistant for Your Terminal',
    'ADM-CLI is a developer-focused CLI tool that automates environment setup and brings an AI-powered daily assistant into your development workflow every day.',
  )

  return (
    <ProductPageLayout
      logoDark="/images/logos/adm-icon.png"
      logoLight="/images/logos/adm-icon-light.png"
      title="ADM-CLI"
      tagline={
        <>
          A full-screen terminal UI (TUI) for developers — automate new-machine setup, chat with a
          GLM-powered AI assistant, and manage GitHub &amp; GitLab, all from a single{' '}
          <Snippet>adm</Snippet> command on macOS, Linux, and Windows.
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
          Requires <span className="font-medium text-creu-fg">Node.js 18+</span>. The curl and
          PowerShell installers check for Node.js and guide you if it&apos;s missing.
        </Text>
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <Card variant="bordered">
            <CardHeader
              leading={<IconPackage aria-hidden="true" className="h-5 w-5 text-creu-fg-muted" />}
              title="npm"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <CodeBlock>npm install -g @crystalplatforms/adm</CodeBlock>
            </CardBody>
          </Card>
          <Card variant="bordered">
            <CardHeader
              leading={<IconPackage aria-hidden="true" className="h-5 w-5 text-creu-fg-muted" />}
              title="Homebrew (macOS/Linux)"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <CodeBlock>{`brew tap CrystalPlatforms/tap
brew install CrystalPlatforms/tap/adm`}</CodeBlock>
            </CardBody>
          </Card>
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
          {/* Launch — pełna szerokość w siatce instalatorów */}
          <Card variant="bordered" className="md:col-span-2">
            <CardHeader
              leading={<IconTerminal aria-hidden="true" className="h-5 w-5 text-creu-fg-muted" />}
              title="Launch the TUI"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <CodeBlock>$ adm # Start the full-screen terminal UI</CodeBlock>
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
                Run <Snippet>/download</Snippet> in the TUI and get Node.js, pnpm, git, SSH keys,
                and dotfiles configured automatically. From hours to minutes.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconRobot aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="AI Assistant"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                Interactive shell with AI-powered code suggestions, commit messages, and debugging.
                Ask questions directly from your terminal.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconGitBranch aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="GitHub & GitLab"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                Manage PRs, issues, and commits without leaving the terminal. Draft PRs, list
                issues, suggest commit messages — all from CLI.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconPlug aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="Plugin System"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                Extend ADM with custom commands. Write plugins as .js files, share via npm or
                GitHub gists, and load at startup.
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
                <Snippet>brew install</Snippet> or <Snippet>curl | sh</Snippet> — one command and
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
                Interactive wizard installs your tools, syncs dotfiles, configures SSH keys and git
                — all in under 5 minutes.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconRobot aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="3. Work"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                Keep ADM running as your daily assistant — AI queries, PR management, commit
                suggestions, and more.
              </Text>
            </CardBody>
          </Card>
        </div>
      </ProductSection>

      {/* What's Inside */}
      <ProductSection index="04" title="What's Inside">
        <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
          <FeatureRow icon={IconGitFork} title="Dotfiles Sync">
            Auto-restore bashrc, zshrc, gitconfig, and SSH config from your GitHub repo or gist.
          </FeatureRow>
          <FeatureRow icon={IconKey} title="Secure Credentials">
            Tokens stored in OS keychain (macOS) or encrypted file (Linux). Connect GitHub &amp;
            GitLab via OAuth or PAT.
          </FeatureRow>
          <FeatureRow icon={IconBolt} title="Smart Commits">
            AI-powered commit message suggestions based on staged changes.
          </FeatureRow>
          <FeatureRow icon={IconSparkles} title="Vibe Features">
            ASCII clock, dev quotes, theme support, and fuzzy command search for a polished
            terminal experience.
          </FeatureRow>
          <FeatureRow icon={IconPackage} title="Repo Templates">
            Pre-made templates for React, Node, and full-stack projects. Clone and start coding
            instantly.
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
            <CodeBlock>{`$ adm              # Launch the full-screen TUI
$ /ai "how do I ..."  # One-off AI query (GLM)
$ /github          # GitHub PRs, issues & commits
$ /download        # Run the setup wizard
$ /theme cyberpunk # Switch theme (6 built-in)
$ /dotfiles        # Sync dotfiles from your repo
$ /upgrade         # Check for and install updates`}</CodeBlock>
          </CardBody>
        </Card>
      </ProductSection>

      {/* Built For */}
      <ProductSection index="06" title="Built For">
        <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-3">
          <FeatureRow icon={IconCircleCheck} title="New Team Members">
            Set up dev machine in under 5 minutes.
          </FeatureRow>
          <FeatureRow icon={IconCircleCheck} title="Experienced Devs">
            Automate daily GitHub/GitLab tasks with AI.
          </FeatureRow>
          <FeatureRow icon={IconCircleCheck} title="Team Leads">
            Standardize toolchain across the team.
          </FeatureRow>
        </div>
      </ProductSection>
    </ProductPageLayout>
  )
}
