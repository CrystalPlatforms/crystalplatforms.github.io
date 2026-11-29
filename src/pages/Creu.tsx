import { cn } from '../utils/helpers'
import { glowAnimation } from '../utils/game-effects'
import { IconBraces, IconBrandReact, IconComponents, IconExternalLink, IconMoonStars, IconPackage, IconPalette, IconPlayerPlay } from '@tabler/icons-react'

// Przykłady kodu na stronę produktu (src = źródło: repo CrystalPlatforms/creudocs).
const INSTALL_COMMAND = 'npm install @crystalplatforms/creu'
const CSS_IMPORT = "import '@crystalplatforms/creu/creu.css'"
const THEME_SNIPPET = '<html data-theme="dark">'
const USAGE_SNIPPET = `import { Button } from '@crystalplatforms/creu'

<Button variant="accent">Save changes</Button>`

function CodeBlock({ children }: { children: string }) {
  return (
    <pre className={cn(
      "bg-gray-950 rounded-lg px-4 py-3 mb-4 overflow-x-auto text-left",
      "border border-indigo-500/20",
      "font-mono text-sm text-emerald-300"
    )}>
      <code>{children}</code>
    </pre>
  )
}

export function Creu() {
  return (
    <div className="min-h-screen bg-gray-900">
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex justify-center mb-4">
              <div className={cn(
                "p-4 rounded-xl",
                "bg-gradient-to-br from-indigo-600 to-purple-600",
                "shadow-lg shadow-indigo-500/30"
              )}>
                <IconPalette aria-hidden="true" className="h-12 w-12 text-white" />
              </div>
            </div>
            <h1 className={cn(
              "text-4xl sm:text-5xl font-bold mb-4",
              "bg-clip-text text-transparent",
              "bg-gradient-to-r from-indigo-400 to-purple-400",
              glowAnimation
            )}>
              Creu
            </h1>
            <p className={cn(
              "text-indigo-300 text-lg",
              "max-w-2xl mx-auto"
            )}>
              A React component library in a light neumorphic style. Creu ships 126 components with dark and light themes built in and no runtime dependencies, and every component has a live demo in the docs.
            </p>
          </div>

          {/* Install */}
          <div className={cn(
            "bg-gradient-to-b from-indigo-900/50 to-purple-900/50",
            "rounded-xl p-8 mb-12",
            "border border-indigo-500/30",
            "shadow-lg shadow-indigo-500/20",
            "text-center"
          )}>
            <h2 className={cn(
              "text-3xl font-bold mb-4",
              "bg-gradient-to-r from-indigo-400 to-purple-400",
              "bg-clip-text text-transparent"
            )}>
              Install Creu
            </h2>
            <p className="text-indigo-300 mb-6 max-w-2xl mx-auto">
              Free and open-source. Works with React 18 or 19 and any ESM bundler: import the stylesheet once, next to your app entry.
            </p>
            <div className="max-w-xl mx-auto">
              <CodeBlock>{INSTALL_COMMAND}</CodeBlock>
              <CodeBlock>{CSS_IMPORT}</CodeBlock>
              <CodeBlock>{THEME_SNIPPET}</CodeBlock>
              <CodeBlock>{USAGE_SNIPPET}</CodeBlock>
            </div>
            <p className="text-indigo-400/70 text-sm">
              The dark theme is the default. Switch to light with data-theme="light" on the html element.
            </p>
          </div>

          {/* Documentation CTA */}
          <div className={cn(
            "bg-gradient-to-b from-gray-900 to-gray-950",
            "rounded-xl p-8 mb-12",
            "border border-indigo-500/20",
            "text-center"
          )}>
            <h2 className={cn(
              "text-2xl font-bold mb-4",
              "bg-gradient-to-r from-indigo-400 to-purple-400",
              "bg-clip-text text-transparent"
            )}>
              Documentation
            </h2>
            <p className="text-indigo-300 mb-6">
              Every component has a live demo and a copyable code example at creu.pages.dev. The theming guide includes full token tables for a custom look.
            </p>
            <a
              href="https://creu.pages.dev"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex items-center gap-2",
                "px-8 py-3 rounded-lg",
                "bg-gradient-to-r from-indigo-600 to-purple-600",
                "text-white font-medium text-lg",
                "hover:from-indigo-500 hover:to-purple-500",
                "transition-shadow duration-300",
                "shadow-lg shadow-indigo-500/20",
                "hover:shadow-xl hover:shadow-indigo-500/30",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              )}
            >
              Open the docs <IconExternalLink aria-hidden="true" className="h-5 w-5" />
            </a>
          </div>

          {/* Core Features */}
          <div className="mb-12">
            <h2 className={cn(
              "text-3xl font-bold text-center mb-8",
              "bg-clip-text text-transparent",
              "bg-gradient-to-r from-indigo-400 to-purple-400"
            )}>
              Core Features
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className={cn(
                "bg-gradient-to-b from-indigo-900/50 to-purple-900/50",
                "rounded-xl p-6",
                "border border-indigo-500/30",
                "shadow-lg shadow-indigo-500/20"
              )}>
                <div className="flex items-center space-x-3 mb-3">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600">
                    <IconComponents aria-hidden="true" className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-indigo-200">126 Components</h3>
                </div>
                <p className="text-indigo-300 text-sm">Buttons, inputs, modals and the rest of the kit, all built on the same Creumorphism foundations.</p>
              </div>
              <div className={cn(
                "bg-gradient-to-b from-indigo-900/50 to-purple-900/50",
                "rounded-xl p-6",
                "border border-indigo-500/30",
                "shadow-lg shadow-indigo-500/20"
              )}>
                <div className="flex items-center space-x-3 mb-3">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600">
                    <IconMoonStars aria-hidden="true" className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-indigo-200">Dark &amp; Light Themes</h3>
                </div>
                <p className="text-indigo-300 text-sm">Dark is the default. Light turns on with a single data-theme attribute on the html element.</p>
              </div>
              <div className={cn(
                "bg-gradient-to-b from-indigo-900/50 to-purple-900/50",
                "rounded-xl p-6",
                "border border-indigo-500/30",
                "shadow-lg shadow-indigo-500/20"
              )}>
                <div className="flex items-center space-x-3 mb-3">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600">
                    <IconBraces aria-hidden="true" className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-indigo-200">Plain CSS Tokens</h3>
                </div>
                <p className="text-indigo-300 text-sm">Themes live in --creu-* CSS variables. Override any token on :root to re-skin the whole system.</p>
              </div>
              <div className={cn(
                "bg-gradient-to-b from-indigo-900/50 to-purple-900/50",
                "rounded-xl p-6",
                "border border-indigo-500/30",
                "shadow-lg shadow-indigo-500/20"
              )}>
                <div className="flex items-center space-x-3 mb-3">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600">
                    <IconPackage aria-hidden="true" className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-indigo-200">Zero Dependencies</h3>
                </div>
                <p className="text-indigo-300 text-sm">No runtime dependencies, no CSS-in-JS, no icon package. The library ships plain CSS and React components.</p>
              </div>
              <div className={cn(
                "bg-gradient-to-b from-indigo-900/50 to-purple-900/50",
                "rounded-xl p-6",
                "border border-indigo-500/30",
                "shadow-lg shadow-indigo-500/20"
              )}>
                <div className="flex items-center space-x-3 mb-3">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600">
                    <IconBrandReact aria-hidden="true" className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-indigo-200">React 18 &amp; 19</h3>
                </div>
                <p className="text-indigo-300 text-sm">One install works with React 18 or 19 and any ESM bundler.</p>
              </div>
              <div className={cn(
                "bg-gradient-to-b from-indigo-900/50 to-purple-900/50",
                "rounded-xl p-6",
                "border border-indigo-500/30",
                "shadow-lg shadow-indigo-500/20"
              )}>
                <div className="flex items-center space-x-3 mb-3">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600">
                    <IconPlayerPlay aria-hidden="true" className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-indigo-200">Live Docs</h3>
                </div>
                <p className="text-indigo-300 text-sm">Every component has a working demo and a code example you can copy straight into your project.</p>
              </div>
            </div>
          </div>

          {/* GitHub CTA */}
          <div className={cn(
            "bg-gradient-to-b from-indigo-900/50 to-purple-900/50",
            "rounded-xl p-8",
            "border border-indigo-500/30",
            "shadow-lg shadow-indigo-500/20",
            "text-center"
          )}>
            <h2 className={cn(
              "text-2xl font-bold mb-4",
              "bg-gradient-to-r from-indigo-400 to-purple-400",
              "bg-clip-text text-transparent"
            )}>
              Follow the development
            </h2>
            <p className="text-indigo-300 mb-6">
              Creu is fully open-source. The component library and these docs live in the creudocs repository under the CrystalPlatforms organization.
            </p>
            <a
              href="https://github.com/CrystalPlatforms/creudocs"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex items-center gap-2",
                "px-8 py-3 rounded-lg",
                "bg-gradient-to-r from-indigo-600 to-purple-600",
                "text-white font-medium text-lg",
                "hover:from-indigo-500 hover:to-purple-500",
                "transition-shadow duration-300",
                "shadow-lg shadow-indigo-500/20",
                "hover:shadow-xl hover:shadow-indigo-500/30",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              )}
            >
              View on GitHub <IconExternalLink aria-hidden="true" className="h-5 w-5" />
            </a>
          </div>
        </div>
      </main>
    </div>
  )
}
