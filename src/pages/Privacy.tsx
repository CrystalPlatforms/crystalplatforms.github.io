import { Link } from 'react-router'
import { Container, Heading, Text } from '@crystalplatforms/creu'
import { ProductSection } from '../components/products/ProductPageLayout'
import { usePageMeta } from '../hooks/usePageMeta'

/**
 * Privacy Policy w szacie Creu (faza 9 — issue #106). Treść polityki 1:1 jak
 * przed fazą — zmienia się wyłącznie oprawa: sekcje w arkuszowym rytmie
 * ProductSection (numer sekcji przeniesiony do dekoracyjnego indeksu 01…09),
 * listy i akapity na tokenach motywu.
 */
export function Privacy() {
  // Meta per trasa (faza 10).
  usePageMeta(
    'Privacy Policy — How We Handle Your Data',
    'How CrystalPlatforms collects, uses and protects your data: what we store, when we share it, which rights you have and how cookies and kids privacy work.',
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

          <div className="mt-12 max-w-3xl space-y-16">
            <ProductSection index="01" title="Information We Collect">
              <div className="space-y-4 leading-relaxed text-creu-fg-muted">
                <p>
                  We collect information that you provide directly to us, such as when you create an
                  account, make a purchase, or contact us for support. This may include:
                </p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>Name and contact information</li>
                  <li>Payment information (processed securely through third-party providers)</li>
                  <li>Game usage data and preferences</li>
                  <li>Communication records when you contact us</li>
                </ul>
              </div>
            </ProductSection>

            <ProductSection index="02" title="How We Use Your Information">
              <div className="space-y-4 leading-relaxed text-creu-fg-muted">
                <p>We use the information we collect to:</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>Provide, maintain, and improve our games and services</li>
                  <li>Process transactions and send related information</li>
                  <li>Send technical notices and support messages</li>
                  <li>Respond to your comments and questions</li>
                  <li>Monitor and analyze trends and usage</li>
                </ul>
              </div>
            </ProductSection>

            <ProductSection index="03" title="Information Sharing">
              <div className="space-y-4 leading-relaxed text-creu-fg-muted">
                <p>We do not sell your personal information. We may share your information only:</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>With your consent</li>
                  <li>To comply with legal obligations</li>
                  <li>With service providers who assist us in operating our services</li>
                  <li>In connection with a business transfer</li>
                </ul>
              </div>
            </ProductSection>

            <ProductSection index="04" title="Data Security">
              <div className="leading-relaxed text-creu-fg-muted">
                <p>
                  We implement appropriate technical and organizational measures to protect your
                  personal information against unauthorized access, alteration, disclosure, or
                  destruction. However, no method of transmission over the Internet is 100% secure.
                </p>
              </div>
            </ProductSection>

            <ProductSection index="05" title="Your Rights">
              <div className="space-y-4 leading-relaxed text-creu-fg-muted">
                <p>
                  Depending on your location, you may have certain rights regarding your personal
                  information, including:
                </p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>The right to access your personal information</li>
                  <li>The right to rectify inaccurate information</li>
                  <li>The right to request deletion of your information</li>
                  <li>The right to object to processing of your information</li>
                  <li>The right to data portability</li>
                </ul>
              </div>
            </ProductSection>

            <ProductSection index="06" title="Cookies and Tracking">
              <div className="leading-relaxed text-creu-fg-muted">
                <p>
                  We use cookies and similar tracking technologies to collect and store information
                  about your usage of our games and services. You can control cookies through your
                  browser settings, though this may affect functionality.
                </p>
              </div>
            </ProductSection>

            <ProductSection index="07" title="Children's Privacy">
              <div className="leading-relaxed text-creu-fg-muted">
                <p>
                  Our services are not directed to children under 13. We do not knowingly collect
                  personal information from children under 13. If you believe we have collected
                  information from a child under 13, please contact us.
                </p>
              </div>
            </ProductSection>

            <ProductSection index="08" title="Changes to This Policy">
              <div className="leading-relaxed text-creu-fg-muted">
                <p>
                  We may update this Privacy Policy from time to time. We will notify you of any
                  changes by posting the new Privacy Policy on this page and updating the
                  &quot;Last updated&quot; date.
                </p>
              </div>
            </ProductSection>

            <ProductSection index="09" title="Contact Us">
              <div className="leading-relaxed text-creu-fg-muted">
                <p>
                  If you have any questions about this Privacy Policy, please contact us at{' '}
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
