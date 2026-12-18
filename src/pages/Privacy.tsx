import { Link } from 'react-router'
import { Container, Heading, Text } from '@crystalplatforms/creu'
import { ProductSection } from '../components/products/ProductPageLayout'
import { usePageMeta } from '../hooks/usePageMeta'

/**
 * Privacy Policy w szacie Creu (faza 9 — issue #106). Treść przepisana na
 * podstawie skanu repozytoriów projektów (issue #112): każde stwierdzenie
 * odpowiada rzeczywistemu zachowaniu kodu. Oprawa bez zmian — sekcje w
 * arkuszowym rytmie ProductSection (indeksy dekoracyjne), listy i akapity
 * na tokenach motywu. „Privacy First" to nowa sekcja wiodąca.
 */
export function Privacy() {
  // Meta per trasa (faza 10).
  usePageMeta(
    'Privacy Policy — Privacy First by Design',
    'What CrystalPlatforms actually collects (almost nothing): no ads, no tracking, no data sales. Most of your data never leaves your device — and here is the short list of exceptions.',
  )

  return (
    <main className="flex-grow">
      <Container maxWidth="lg" padding="lg">
        <div className="py-12 sm:py-16">
          <Heading level={1} className="text-4xl sm:text-5xl">
            Privacy Policy
          </Heading>
          <Text tone="muted" className="mt-4">
            Last updated:{' '}
            {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </Text>

          <div className="mt-8 max-w-3xl space-y-4 leading-relaxed text-creu-fg-muted">
            <p>
              CrystalPlatforms is a small indie studio, and privacy is not a legal afterthought
              here — it is how our projects are built. This page describes what actually happens
              with your data across our website, games and apps. Everything below reflects how the
              code behaves today, and since our projects are open source, you can verify it
              yourself.
            </p>
          </div>

          <div className="mt-12 max-w-3xl space-y-16">
            <ProductSection index="01" title="Privacy First">
              <div className="space-y-4 leading-relaxed text-creu-fg-muted">
                <p>
                  The short version: we do not sell your data, we do not show ads, and this website
                  tracks nobody. Most of our projects never send your data anywhere at all — your
                  scores, settings, chats and files stay on your device or on the server you choose
                  to run them on.
                </p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>No ads anywhere in our games and apps</li>
                  <li>No sale or rental of personal data — ever</li>
                  <li>No analytics or tracking scripts on this website</li>
                  <li>
                    Local-first by default: our browser games, ADM-CLI, umux and Klepai keep
                    your data on your device
                  </li>
                  <li>
                    Self-hosted by design: Wspólniak runs on your family&apos;s own Cloudflare
                    account
                  </li>
                  <li>
                    A few products do send something (ExSize accounts, optional School&apos;s Out!
                    sign-in, and one anonymous launch counter each in umux and Klepai) — each
                    case is spelled out below
                  </li>
                </ul>
              </div>
            </ProductSection>

            <ProductSection index="02" title="Information We Collect">
              <div className="space-y-4 leading-relaxed text-creu-fg-muted">
                <p>
                  This website (crystal-studio.dev) is static and collects nothing on its own: no
                  analytics, no fingerprinting, no cookies set by us. The only thing it remembers
                  about you is your light/dark theme preference, kept in your browser&apos;s
                  localStorage. Two things on this site do involve your browser talking to
                  third-party services:
                </p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>
                    The contact form sends your email address, subject and message to Formspree, a
                    form-processing service, which forwards your message to us
                  </li>
                  <li>
                    Download panels (umux, Klepai) query GitHub&apos;s public API in your
                    browser to show the latest release — a standard request to GitHub that carries
                    nothing about you beyond what any website visit does
                  </li>
                </ul>
                <p>
                  Coin Collector and Sprint&apos;n Survive are plain static files hosted on GitHub
                  Pages and embedded here. They have no backend and no telemetry: your score exists
                  only inside the game while you play.
                </p>
                <p>
                  School&apos;s Out! makes signing in optional. If you create an account, it is
                  handled by Google Firebase Authentication (email/password, or an anonymous
                  account), and your profile — username, coins, purchases, and your email address
                  (empty for guest accounts) — is stored in the game&apos;s Firebase database,
                  protected by rules that let only you read and write your own profile. Prefer not
                  to share anything? Use the local guest mode: nothing then leaves your device.
                  The game itself contains no analytics and sends no telemetry.
                </p>
                <p>
                  ExSize is a hosted family app, so the data you enter lives on its own backend (a
                  PostgreSQL database): your account email, a hashed password or a Google sign-in,
                  your nickname and role, an optional date of birth and phone number, your
                  family&apos;s tasks, progress and any photos you attach, plus a push-notification
                  subscription if you enable reminders. The app contains no third-party analytics
                  and no ads, and nothing is sold.
                </p>
                <p>
                  Wspólniak is self-hosted: photos, posts and comments live in your family&apos;s
                  own instance, on the admin&apos;s own Cloudflare account. Nobody signs up
                  publicly — the admin creates accounts and hands out magic links — so there are no
                  passwords to leak and no tracking of any kind.
                </p>
                <p>
                  ADM-CLI, umux and Klepai are local-first desktop apps. ADM-CLI talks to GitHub
                  Releases only (install, update and integrity checks) and collects nothing. umux
                  keeps settings and terminal content on your device; on every launch it quietly
                  counts one anonymous visit via CounterAPI — a public counter that receives no
                  payload and no identifiers — and checks GitHub Releases for updates (this is
                  documented in umux&apos;s own privacy policy). Klepai works the same way:
                  everything stays in a local SQLite database, there are no accounts, and your
                  prompts and API keys go only to the model servers you configure yourself — the
                  only thing it ever sends out is the same single anonymous launch count via
                  CounterAPI.
                </p>
                <p>
                  Creu is a React component library and a static documentation site — it collects
                  nothing.
                </p>
              </div>
            </ProductSection>

            <ProductSection index="03" title="How We Use Your Information">
              <div className="space-y-4 leading-relaxed text-creu-fg-muted">
                <p>
                  Because almost nothing is collected, there is almost nothing to use. What does
                  reach us is used for exactly one purpose:
                </p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>
                    Running the feature you asked for — an ExSize account, a School&apos;s Out!
                    profile, or the push reminders you enabled
                  </li>
                  <li>Reading and replying to messages sent through the contact form</li>
                  <li>
                    Counting anonymous launches in umux and Klepai, to decide what is worth
                    working on next
                  </li>
                </ul>
                <p>
                  Nothing is used for advertising, profiling, or training machine-learning models.
                </p>
              </div>
            </ProductSection>

            <ProductSection index="04" title="Information Sharing">
              <div className="space-y-4 leading-relaxed text-creu-fg-muted">
                <p>
                  We never sell or rent personal data, and no advertising network ever sees your
                  data. Information goes to third parties only where a feature genuinely requires
                  it:
                </p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>
                    Google Firebase — optional School&apos;s Out! accounts, and the Google
                    Analytics for Firebase service the game initializes
                  </li>
                  <li>Formspree — delivering contact-form messages to us</li>
                  <li>ExSize&apos;s own backend and its database host — storing the family data you enter</li>
                  <li>CounterAPI — one anonymous launch counter each in umux and Klepai</li>
                  <li>
                    GitHub — release downloads, update checks and the public release-info requests
                    made by download panels
                  </li>
                  <li>
                    Your own Cloudflare account — where a self-hosted Wspólniak instance lives
                  </li>
                </ul>
                <p>We may disclose information only if the law ever compels us to.</p>
              </div>
            </ProductSection>

            <ProductSection index="05" title="Data Security">
              <div className="space-y-4 leading-relaxed text-creu-fg-muted">
                <p>
                  Our code is open source, so the claims below can be checked rather than trusted:
                  passwords in ExSize are hashed and never logged, Firebase rules restrict
                  School&apos;s Out! profiles to their owners, Wspólniak&apos;s magic links mean
                  no password database exists to steal, and all traffic runs over HTTPS.
                </p>
                <p>
                  That said, this is a hobby-scale studio: our projects are provided without any
                  guarantee of perfect security. If you find a vulnerability, please tell us via
                  the contact page and we will fix it.
                </p>
              </div>
            </ProductSection>

            <ProductSection index="06" title="Your Rights">
              <div className="space-y-4 leading-relaxed text-creu-fg-muted">
                <p>
                  The strongest right is built into how our software works: most of your data
                  never leaves your device, so deleting it is as simple as clearing the
                  app&apos;s data or uninstalling. Beyond that:
                </p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>
                    ExSize: full account deletion with cascading removal of family data, directly
                    in the app; deleting a child&apos;s profile is handled by their parents, with
                    special care for children under 16
                  </li>
                  <li>
                    School&apos;s Out!: delete your game account by contacting us — or simply play
                    in local guest mode, where nothing is stored anywhere
                  </li>
                  <li>
                    Wspólniak: the admin of your instance controls, and can remove, all family
                    data on their own infrastructure
                  </li>
                  <li>
                    Contact-form messages: kept only long enough to answer, then discarded
                  </li>
                  <li>
                    Where GDPR or similar laws apply, you keep the standard rights of access,
                    rectification, export and objection — though in most cases we simply do not
                    hold the data in question
                  </li>
                </ul>
              </div>
            </ProductSection>

            <ProductSection index="07" title="Cookies and Tracking">
              <div className="leading-relaxed text-creu-fg-muted">
                <p>
                  There is nothing to opt out of. This website sets no tracking or advertising
                  cookies and loads no third-party analytics scripts — the only thing it remembers
                  about you is your light/dark theme preference, stored in your browser&apos;s
                  localStorage. Our games and apps behave the same: preferences and data stay in
                  your browser or on your device, and no cross-site tracking of any kind takes
                  place.
                </p>
              </div>
            </ProductSection>

            <ProductSection index="08" title="Children's Privacy">
              <div className="space-y-4 leading-relaxed text-creu-fg-muted">
                <p>
                  One of our projects, ExSize, is built specifically for families with children,
                  so children&apos;s privacy is treated as a feature, not an afterthought:
                </p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>
                    Child profiles are visible only to the child and their own parents — no public
                    profiles and no communication between families
                  </li>
                  <li>
                    No ads anywhere in the app, and ExBucks cannot be bought with real money, so
                    there is no payment path for a child to stumble into
                  </li>
                  <li>
                    A child&apos;s data is removed together with their profile on the
                    parent&apos;s request, with special handling for children under 16
                  </li>
                  <li>
                    Our browser games have no chat and no social features at all, and
                    School&apos;s Out! can be played as a local guest, so a child never needs an
                    account; if a child&apos;s account exists anyway, a parent can ask us to
                    delete it
                  </li>
                </ul>
                <p>
                  Our other services are not directed at children under 13, and we do not knowingly
                  collect more from them than described in this policy.
                </p>
              </div>
            </ProductSection>

            <ProductSection index="09" title="Changes to This Policy">
              <div className="leading-relaxed text-creu-fg-muted">
                <p>
                  As our projects evolve, this policy will be updated to describe how they actually
                  behave — the code behind every claim above is public. Material changes will be
                  reflected in the &quot;Last updated&quot; date at the top of this page.
                </p>
              </div>
            </ProductSection>

            <ProductSection index="10" title="Contact Us">
              <div className="leading-relaxed text-creu-fg-muted">
                <p>
                  If you have any questions about this Privacy Policy — or want your data removed —
                  please reach us at{' '}
                  <Link
                    to="/contact"
                    className="text-creu-accent underline underline-offset-2"
                  >
                    our contact page
                  </Link>
                  . Messages sent through that form are delivered to us via Formspree.
                </p>
              </div>
            </ProductSection>
          </div>
        </div>
      </Container>
    </main>
  )
}
