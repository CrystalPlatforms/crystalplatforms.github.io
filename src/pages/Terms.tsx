import { Link } from 'react-router'
import { Container, Heading, Text } from '@crystalplatforms/creu'
import { ProductSection } from '../components/products/ProductPageLayout'
import { usePageMeta } from '../hooks/usePageMeta'

/**
 * Terms of Service w szacie Creu (faza 9 — issue #106). Treść przepisana na
 * podstawie skanu repozytoriów projektów (issue #112) — realistycznie, w tonie
 * projektów open-source/hobby. Oprawa bez zmian: sekcje w arkuszowym rytmie
 * ProductSection (indeksy dekoracyjne), reszta wyłącznie oprawa na tokenach
 * motywu. „Privacy First" to nowa sekcja wiodąca.
 */
export function Terms() {
  // Meta per trasa (faza 10).
  usePageMeta(
    'Terms of Service — Fair Rules, No Fine Print',
    'Plain-language rules for CrystalPlatforms games and apps: free to play and use, open source, no ads — privacy first. What you can do, what we promise and what nobody can guarantee.',
  )

  return (
    <main className="flex-grow">
      <Container maxWidth="lg" padding="lg">
        <div className="py-12 sm:py-16">
          <Heading level={1} className="text-4xl sm:text-5xl">
            Terms of Service
          </Heading>
          <Text tone="muted" className="mt-4">
            Last updated:{' '}
            {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </Text>

          <div className="mt-12 max-w-3xl space-y-16">
            <ProductSection index="01" title="Privacy First">
              <div className="leading-relaxed text-creu-fg-muted">
                <p>
                  Our products are built privacy-first: no ads, no data sales, no tracking — and in
                  most cases your data simply never leaves your device. The exact data practices
                  for each game and app are described in our{' '}
                  <Link
                    to="/privacy"
                    className="text-creu-accent underline underline-offset-2"
                  >
                    Privacy Policy
                  </Link>
                  . The rules below govern how you may use our projects; the Privacy Policy governs
                  your data.
                </p>
              </div>
            </ProductSection>

            <ProductSection index="02" title="Acceptance of Terms">
              <div className="leading-relaxed text-creu-fg-muted">
                <p>
                  By using any CrystalPlatforms website, game or application, you agree to these
                  terms. They are deliberately short and written in plain language — we are an
                  indie studio, not a corporation, and our projects are hobby-scale, open-source
                  software. If you do not agree, please do not use the projects.
                </p>
              </div>
            </ProductSection>

            <ProductSection index="03" title="Use License">
              <div className="space-y-4 leading-relaxed text-creu-fg-muted">
                <p>
                  Our browser games are free to play, with no ads and nothing to buy. Our apps are
                  open source — their source code is public, and your rights to use, modify and
                  redistribute them are defined by each project&apos;s own license (for example MIT
                  for ADM-CLI and umux, AGPL-3.0 for Wspólniak), not by this page. What this page
                  asks of everyone:
                </p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>Play and use the projects for anything lawful, personal or otherwise</li>
                  <li>Respect each project&apos;s license when reusing its code</li>
                  <li>Keep license and copyright notices in the source intact</li>
                  <li>Don&apos;t present a CrystalPlatforms project as your own product</li>
                </ul>
              </div>
            </ProductSection>

            <ProductSection index="04" title="Accounts and Registration">
              <div className="space-y-4 leading-relaxed text-creu-fg-muted">
                <p>
                  Most of our projects need no account at all — you can play every game as a guest
                  and use the desktop tools with zero sign-up. Where accounts exist, they are
                  simple:
                </p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>
                    ExSize: an account with your email and a password (or a Google sign-in);
                    children join through their parents
                  </li>
                  <li>
                    School&apos;s Out!: signing in is optional — a local guest mode works with no
                    account
                  </li>
                  <li>
                    Wspólniak: the family admin creates accounts and hands out magic links — no
                    passwords at all
                  </li>
                </ul>
                <p>
                  You are responsible for keeping access to your accounts safe and for the activity
                  that happens under them. On self-hosted instances, the instance admin is
                  responsible for their family&apos;s accounts.
                </p>
              </div>
            </ProductSection>

            <ProductSection index="05" title="User Conduct">
              <div className="space-y-4 leading-relaxed text-creu-fg-muted">
                <p>You agree not to use our projects to:</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>Violate any laws or regulations</li>
                  <li>Infringe upon the rights of others</li>
                  <li>Transmit any harmful or malicious code</li>
                  <li>Engage in any fraudulent activity</li>
                  <li>Harass, abuse, or harm other users</li>
                  <li>Interfere with or disrupt the service</li>
                  <li>
                    Attack or overload our sites and services — or run a self-hosted instance
                    beyond its single-family purpose
                  </li>
                </ul>
              </div>
            </ProductSection>

            <ProductSection index="06" title="Purchases and Payments">
              <div className="leading-relaxed text-creu-fg-muted">
                <p>
                  Almost everything we make is free: our games cost nothing, contain no ads, and
                  in-game currency cannot be bought with real money. The one paid thing today is
                  ExSize&apos;s optional SizePass plan, whose price and features are shown at the
                  moment of purchase. Prices and features may change as the projects evolve; the
                  free tiers stay free.
                </p>
              </div>
            </ProductSection>

            <ProductSection index="07" title="Intellectual Property">
              <div className="leading-relaxed text-creu-fg-muted">
                <p>
                  The source code of our open-source projects is available under their respective
                  licenses, and you may use it as those licenses allow. The CrystalPlatforms name,
                  the studio&apos;s logos, the games&apos; art and audio, and the content of this
                  website are not covered by those code licenses and remain the property of
                  CrystalPlatforms — please don&apos;t reuse the branding without permission.
                </p>
              </div>
            </ProductSection>

            <ProductSection index="08" title="Disclaimer">
              <div className="leading-relaxed text-creu-fg-muted">
                <p>
                  Our projects are developed in someone&apos;s free time and provided on an
                  &apos;as is&apos; basis, without warranties of any kind, expressed or implied —
                  including fitness for a particular purpose. They may contain bugs, may change,
                  and may be discontinued. Use them at your own risk.
                </p>
              </div>
            </ProductSection>

            <ProductSection index="09" title="Limitations of Liability">
              <div className="leading-relaxed text-creu-fg-muted">
                <p>
                  To the fullest extent the law allows, CrystalPlatforms is not liable for any
                  damages — including lost data or profits — arising out of the use or inability to
                  use our projects. If something breaks, tell us and we will do our best to help,
                  but the software comes with no guarantees.
                </p>
              </div>
            </ProductSection>

            <ProductSection index="10" title="Termination">
              <div className="leading-relaxed text-creu-fg-muted">
                <p>
                  Most of our projects have nothing to terminate — no account, no contract. Where
                  accounts exist (for example in ExSize), you can delete your account at any time,
                  and we may restrict access to a service if someone abuses it. On self-hosted
                  instances like Wspólniak, the family admin manages their own members.
                </p>
              </div>
            </ProductSection>

            <ProductSection index="11" title="Changes to Terms">
              <div className="leading-relaxed text-creu-fg-muted">
                <p>
                  These terms may change as the projects evolve. The current version always lives
                  on this page, and significant changes will be reflected in the &quot;Last
                  updated&quot; date. Continuing to use a project after a change means you accept
                  the updated terms.
                </p>
              </div>
            </ProductSection>

            <ProductSection index="12" title="Contact Information">
              <div className="leading-relaxed text-creu-fg-muted">
                <p>
                  If you have any questions about these Terms of Service, please contact us at{' '}
                  <Link
                    to="/contact"
                    className="text-creu-accent underline underline-offset-2"
                  >
                    our contact page
                  </Link>
                  .
                </p>
              </div>
            </ProductSection>
          </div>
        </div>
      </Container>
    </main>
  )
}
