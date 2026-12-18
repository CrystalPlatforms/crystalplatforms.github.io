import {
  IconBraces,
  IconBrandReact,
  IconComponents,
  IconExternalLink,
  IconMoonStars,
  IconPackage,
  IconPlayerPlay,
} from '@tabler/icons-react'
import { Card, CardBody, CardHeader, CodeBlock, Heading, Note, Text } from '@crystalplatforms/creu'
import { ProductPageLayout, ProductSection } from '../components/products/ProductPageLayout'
import { usePageMeta } from '../hooks/usePageMeta'

const REPO = 'https://github.com/CrystalPlatforms/creudocs'

// Przykłady kodu na stronę produktu (src = źródło: repo CrystalPlatforms/creudocs).
const INSTALL_COMMAND = 'npm install @crystalplatforms/creu'
const CSS_IMPORT = "import '@crystalplatforms/creu/creu.css'"
const THEME_SNIPPET = '<html data-theme="dark">'
const USAGE_SNIPPET = `import { Button } from '@crystalplatforms/creu'

<Button variant="accent">Save changes</Button>`

/**
 * Creu w szacie Creu (faza 7 podstron produktowych — issue #105). Treść i cele
 * linków 1:1 jak przed fazą: docs → creu.pages.dev, repo → CrystalPlatforms/
 * creudocs, cztery bloki kodu instalacji, sześć kart Core Features, dopisek
 * o domyślnym motywie. Wspólny layout produktowy z fazy 6 (#103) — logotypy
 * pod motyw (logoDark/logoLight, klasy logo-theme-*) pobrane z repo creudocs.
 */
export function Creu() {
  // Meta per trasa (faza 10).
  usePageMeta(
    'Creu — Light Neumorphic React UI Library',
    'Creu is a React component library in a light neumorphic style — 100+ components, dark and light themes built in, zero runtime dependencies, open-source.',
  )

  return (
    <ProductPageLayout
      logoDark="/images/logos/creu-logo-trans.png"
      logoLight="/images/logos/creu-logo-light-trans.png"
      title="Creu"
      tagline="A React component library in a light neumorphic style. Creu ships 100+ components with dark and light themes built in and no runtime dependencies, and every component has a live demo in the docs."
      cta={{
        heading: 'Documentation',
        description:
          'Every component has a live demo and a copyable code example at creu.pages.dev. The theming guide includes full token tables for a custom look.',
        actions: [
          { label: 'Open the docs', href: 'https://creu.pages.dev', icon: IconExternalLink },
        ],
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
              Creu is fully open-source. The component library and these docs live in the creudocs
              repository under the CrystalPlatforms organization.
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

      {/* Install */}
      <ProductSection index="01" title="Install Creu">
        <div className="max-w-3xl">
          <Text tone="muted">
            Free and open-source. Works with React 18 or 19 and any ESM bundler: import the
            stylesheet once, next to your app entry.
          </Text>
          <div className="mt-6 space-y-4">
            <CodeBlock>{INSTALL_COMMAND}</CodeBlock>
            <CodeBlock>{CSS_IMPORT}</CodeBlock>
            <CodeBlock>{THEME_SNIPPET}</CodeBlock>
            <CodeBlock>{USAGE_SNIPPET}</CodeBlock>
          </div>
          <Note variant="neutral" className="mt-6">
            The dark theme is the default. Switch to light with data-theme=&quot;light&quot; on the
            html element.
          </Note>
        </div>
      </ProductSection>

      {/* Core Features */}
      <ProductSection index="02" title="Core Features">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconComponents aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="100+ Components"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                Buttons, inputs, modals and the rest of the kit, all built on the same Creumorphism
                foundations.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconMoonStars aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="Dark &amp; Light Themes"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                Dark is the default. Light turns on with a single data-theme attribute on the html
                element.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconBraces aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="Plain CSS Tokens"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                Themes live in --creu-* CSS variables. Override any token on :root to re-skin the
                whole system.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconPackage aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="Zero Dependencies"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                No runtime dependencies, no CSS-in-JS, no icon package. The library ships plain CSS
                and React components.
              </Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconBrandReact aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="React 18 &amp; 19"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">One install works with React 18 or 19 and any ESM bundler.</Text>
            </CardBody>
          </Card>
          <Card variant="bordered" hoverable className="h-full">
            <CardHeader
              leading={<IconPlayerPlay aria-hidden="true" className="h-6 w-6 text-creu-fg-muted" />}
              title="Live Docs"
              titleAs="h3"
              className="mb-4"
            />
            <CardBody>
              <Text tone="muted">
                Every component has a working demo and a code example you can copy straight into
                your project.
              </Text>
            </CardBody>
          </Card>
        </div>
      </ProductSection>
    </ProductPageLayout>
  )
}
