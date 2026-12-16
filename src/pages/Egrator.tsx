import { useState, useEffect } from 'react'
import {
  IconBolt,
  IconBook,
  IconBookmark,
  IconBrandGithub,
  IconCode,
  IconDatabase,
  IconDownload,
  IconFileText,
  IconFolder,
  IconKey,
  IconLayoutDashboard,
  IconLink,
  IconPrinter,
  IconPuzzle,
  IconQrcode,
  IconSettings,
  IconShare,
  IconWorld,
} from '@tabler/icons-react'
import { Card, CardBody, CardHeader, Heading, Kbd, Text } from '@crystalplatforms/creu'
import { ProductPageLayout, ProductSection } from '../components/products/ProductPageLayout'

// GitHub repository owner and name
const GITHUB_REPO_OWNER = 'CrystalPlatforms'
const GITHUB_REPO_NAME = 'EgraTor'

interface GitHubRelease {
  tag_name: string
  name: string
  published_at: string
  assets: Array<{
    name: string
    browser_download_url: string
    size: number
  }>
  html_url: string
}

// Nieaktywne przyciski pobierania — stan z przed fazy (logika i zachowanie bez zmian).
const disabledButtonClass =
  'creu-button creu-button--bordered cursor-not-allowed opacity-50 disabled:pointer-events-none'

/**
 * EgraTor Browser w szacie Creu (faza podstron produktowych — issue #103).
 * Logika pobierania release'ów z API GitHuba bez zmian (ten sam fetch, te same
 * stany loading/release/fallback, przyciski nadal nieaktywne jak przed fazą).
 * Treść — w tym nagłówki będące artefaktami („IconDownload EgraTor",
 * „IconKeyboard Shortcuts") — zostawiona verbatim, poprawa poza zakresem fazy.
 * Dynamiczny panel pobierania pełni rolę panelu hero (heroPanel).
 */
function DownloadPanel({
  latestRelease,
  loading,
}: {
  latestRelease: GitHubRelease | null
  loading: boolean
}) {
  return (
    <Card variant="raised" className="h-full w-full">
      <CardBody className="flex h-full flex-col gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-creu-border bg-creu-surface-raised shadow-[var(--creu-raise)]">
          <IconDownload aria-hidden="true" className="h-6 w-6 text-creu-accent" />
        </div>
        <Heading level={2} className="text-xl sm:text-2xl">
          IconDownload EgraTor
        </Heading>

        {loading ? (
          <Text tone="muted">Checking for available versions...</Text>
        ) : latestRelease ? (
          <div className="space-y-4">
            <div>
              <Text tone="muted">
                Latest version:{' '}
                <span className="font-bold text-creu-fg">{latestRelease.tag_name}</span>
              </Text>
              <Text tone="muted" className="mt-1 text-sm">
                Published: {new Date(latestRelease.published_at).toLocaleDateString('en-US')}
              </Text>
            </div>

            {latestRelease.assets.length > 0 ? (
              <div className="space-y-2">
                {latestRelease.assets.map((asset, index) => (
                  <button
                    key={index}
                    disabled
                    className={`${disabledButtonClass} w-full justify-between p-4 text-left`}
                  >
                    <span className="flex items-center gap-3">
                      <IconDownload aria-hidden="true" className="h-5 w-5" />
                      <span>
                        <span className="block font-semibold">{asset.name}</span>
                        <span className="block text-sm opacity-70">{formatFileSize(asset.size)}</span>
                      </span>
                    </span>
                    <IconDownload aria-hidden="true" className="h-5 w-5" />
                  </button>
                ))}
              </div>
            ) : (
              <button disabled className={`${disabledButtonClass} px-6 py-3`}>
                View All Releases
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <Text tone="muted">Failed to load release information</Text>
            <button disabled className={`${disabledButtonClass} px-6 py-3`}>
              <IconBrandGithub aria-hidden="true" className="h-5 w-5" />
              View Releases on GitHub
            </button>
          </div>
        )}
      </CardBody>
    </Card>
  )
}

function formatFileSize(bytes: number) {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
}

export function Egrator() {
  const [latestRelease, setLatestRelease] = useState<GitHubRelease | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchLatestRelease = async () => {
      try {
        const response = await fetch(
          `https://api.github.com/repos/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}/releases/latest`
        )
        if (response.ok) {
          const data = await response.json()
          setLatestRelease(data)
        }
      } catch (error) {
        console.error('Error fetching release:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchLatestRelease()
  }, [])

  return (
    <ProductPageLayout
      logo="/images/logos/egrator-icon.png"
      title="EgraTor Browser"
      tagline="Modern web browser built on Electron and Chromium with neumorphism design"
      heroPanel={<DownloadPanel latestRelease={latestRelease} loading={loading} />}
    >
      {/* Left Panel - Categories / Right Panel - Tools */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Card variant="bordered" className="h-full">
          <CardHeader
            leading={<IconFolder aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
            title="Left Panel - Categories"
            titleAs="h2"
            className="mb-4"
          />
          <CardBody>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <IconFolder aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-creu-fg-muted" />
                <div>
                  <p className="font-medium text-creu-fg">Categories</p>
                  <Text tone="muted" className="text-sm">
                    IconHome, Work, Entertainment, Social (can add custom ones)
                  </Text>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <IconWorld aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-creu-fg-muted" />
                <div>
                  <p className="font-medium text-creu-fg">Pages/Applications</p>
                  <Text tone="muted" className="text-sm">
                    Rounded square icons as SVG graphics
                  </Text>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <IconLink aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-creu-fg-muted" />
                <div>
                  <p className="font-medium text-creu-fg">WEB</p>
                  <Text tone="muted" className="text-sm">
                    Link to crystalgames.studio
                  </Text>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <IconSettings aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-creu-fg-muted" />
                <div>
                  <p className="font-medium text-creu-fg">Adding</p>
                  <Text tone="muted" className="text-sm">
                    Ability to add custom categories and pages
                  </Text>
                </div>
              </li>
            </ul>
          </CardBody>
        </Card>

        <Card variant="bordered" className="h-full">
          <CardHeader
            leading={<IconLayoutDashboard aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
            title="Right Panel - Tools"
            titleAs="h2"
            className="mb-4"
          />
          <CardBody>
            <div className="space-y-4">
              <div>
                <p className="font-medium text-creu-fg">Tools:</p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <div className="flex items-center gap-2">
                    <IconBolt aria-hidden="true" className="h-4 w-4 shrink-0 text-creu-fg-muted" />
                    <Text tone="muted" className="text-sm">
                      AI Assistant
                    </Text>
                  </div>
                  <div className="flex items-center gap-2">
                    <IconKey aria-hidden="true" className="h-4 w-4 shrink-0 text-creu-fg-muted" />
                    <Text tone="muted" className="text-sm">
                      Password Manager
                    </Text>
                  </div>
                  <div className="flex items-center gap-2">
                    <IconBookmark aria-hidden="true" className="h-4 w-4 shrink-0 text-creu-fg-muted" />
                    <Text tone="muted" className="text-sm">
                      Bookmarks
                    </Text>
                  </div>
                  <div className="flex items-center gap-2">
                    <IconDownload aria-hidden="true" className="h-4 w-4 shrink-0 text-creu-fg-muted" />
                    <Text tone="muted" className="text-sm">
                      Downloads
                    </Text>
                  </div>
                  <div className="flex items-center gap-2">
                    <IconFileText aria-hidden="true" className="h-4 w-4 shrink-0 text-creu-fg-muted" />
                    <Text tone="muted" className="text-sm">
                      Notes
                    </Text>
                  </div>
                  <div className="flex items-center gap-2">
                    <IconLayoutDashboard aria-hidden="true" className="h-4 w-4 shrink-0 text-creu-fg-muted" />
                    <Text tone="muted" className="text-sm">
                      Split and dock
                    </Text>
                  </div>
                  <div className="flex items-center gap-2">
                    <IconPuzzle aria-hidden="true" className="h-4 w-4 shrink-0 text-creu-fg-muted" />
                    <Text tone="muted" className="text-sm">
                      Extensions
                    </Text>
                  </div>
                  <div className="flex items-center gap-2">
                    <IconDatabase aria-hidden="true" className="h-4 w-4 shrink-0 text-creu-fg-muted" />
                    <Text tone="muted" className="text-sm">
                      Other Data
                    </Text>
                  </div>
                </div>
              </div>
              <div>
                <p className="font-medium text-creu-fg">Actions:</p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <div className="flex items-center gap-2">
                    <IconPrinter aria-hidden="true" className="h-4 w-4 shrink-0 text-creu-fg-muted" />
                    <Text tone="muted" className="text-sm">
                      Print
                    </Text>
                  </div>
                  <div className="flex items-center gap-2">
                    <IconQrcode aria-hidden="true" className="h-4 w-4 shrink-0 text-creu-fg-muted" />
                    <Text tone="muted" className="text-sm">
                      Generate QR IconCode
                    </Text>
                  </div>
                  <div className="flex items-center gap-2">
                    <IconShare aria-hidden="true" className="h-4 w-4 shrink-0 text-creu-fg-muted" />
                    <Text tone="muted" className="text-sm">
                      Send/Share
                    </Text>
                  </div>
                  <div className="flex items-center gap-2">
                    <IconBook aria-hidden="true" className="h-4 w-4 shrink-0 text-creu-fg-muted" />
                    <Text tone="muted" className="text-sm">
                      Reader Mode
                    </Text>
                  </div>
                  <div className="flex items-center gap-2">
                    <IconLink aria-hidden="true" className="h-4 w-4 shrink-0 text-creu-fg-muted" />
                    <Text tone="muted" className="text-sm">
                      Copy URL
                    </Text>
                  </div>
                  <div className="flex items-center gap-2">
                    <IconCode aria-hidden="true" className="h-4 w-4 shrink-0 text-creu-fg-muted" />
                    <Text tone="muted" className="text-sm">
                      Dev Mode
                    </Text>
                  </div>
                </div>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Browser Features */}
      <ProductSection index="01" title="Browser Features">
        <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
          <div className="flex items-start gap-3">
            <IconLayoutDashboard aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-creu-fg-muted" />
            <div>
              <p className="font-medium text-creu-fg">Tabs</p>
              <Text tone="muted" className="text-sm">
                Tab system with ability to add/close tabs
              </Text>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <IconWorld aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-creu-fg-muted" />
            <div>
              <p className="font-medium text-creu-fg">Navigation</p>
              <Text tone="muted" className="text-sm">
                URL bar with automatic search recognition
              </Text>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <IconBolt aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-creu-fg-muted" />
            <div>
              <p className="font-medium text-creu-fg">IconKeyboard Shortcuts</p>
              <Text tone="muted" className="text-sm">
                Ctrl+T, Ctrl+W, Ctrl+R, Ctrl+L, F12
              </Text>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <IconDatabase aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-creu-fg-muted" />
            <div>
              <p className="font-medium text-creu-fg">Data Storage</p>
              <Text tone="muted" className="text-sm">
                Automatic saving of settings and data
              </Text>
            </div>
          </div>
        </div>
      </ProductSection>

      {/* IconKeyboard Shortcuts */}
      <ProductSection index="02" title="IconKeyboard Shortcuts">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="flex items-center justify-between rounded-lg bg-creu-surface-inset px-4 py-3">
            <Kbd>Ctrl+T</Kbd>
            <Text tone="muted">New Tab</Text>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-creu-surface-inset px-4 py-3">
            <Kbd>Ctrl+W</Kbd>
            <Text tone="muted">Close Tab</Text>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-creu-surface-inset px-4 py-3">
            <Kbd>Ctrl+R</Kbd>
            <Text tone="muted">Refresh Page</Text>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-creu-surface-inset px-4 py-3">
            <Kbd>Ctrl+L</Kbd>
            <Text tone="muted">Focus URL Bar</Text>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-creu-surface-inset px-4 py-3">
            <Kbd>F12</Kbd>
            <Text tone="muted">Open/Close DevTools</Text>
          </div>
        </div>
      </ProductSection>

      {/* Technologies */}
      <ProductSection index="03" title="Technologies">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className="rounded-lg bg-creu-surface-inset p-4">
            <IconCode aria-hidden="true" className="mb-2 h-6 w-6 text-creu-fg-muted" />
            <p className="font-medium text-creu-fg">Electron</p>
            <Text tone="muted" className="text-sm">
              Desktop framework
            </Text>
          </div>
          <div className="rounded-lg bg-creu-surface-inset p-4">
            <IconWorld aria-hidden="true" className="mb-2 h-6 w-6 text-creu-fg-muted" />
            <p className="font-medium text-creu-fg">Chromium</p>
            <Text tone="muted" className="text-sm">
              Browser engine
            </Text>
          </div>
          <div className="rounded-lg bg-creu-surface-inset p-4">
            <IconLayoutDashboard aria-hidden="true" className="mb-2 h-6 w-6 text-creu-fg-muted" />
            <p className="font-medium text-creu-fg">Neumorphism</p>
            <Text tone="muted" className="text-sm">
              UI style
            </Text>
          </div>
          <div className="rounded-lg bg-creu-surface-inset p-4">
            <IconDatabase aria-hidden="true" className="mb-2 h-6 w-6 text-creu-fg-muted" />
            <p className="font-medium text-creu-fg">electron-store</p>
            <Text tone="muted" className="text-sm">
              Data storage
            </Text>
          </div>
        </div>
      </ProductSection>
    </ProductPageLayout>
  )
}
