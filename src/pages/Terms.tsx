import { Link } from 'react-router'
import { Container, Heading, Text } from '@crystalplatforms/creu'
import { ProductSection } from '../components/products/ProductPageLayout'
import { usePageMeta } from '../hooks/usePageMeta'

/**
 * Terms of Service w szacie Creu (faza 9 — issue #106). Treść regulaminu 1:1
 * jak przed fazą — numer sekcji przeniesiony do dekoracyjnego indeksu
 * ProductSection (01…11), reszta to wyłącznie oprawa na tokenach motywu.
 */
export function Terms() {
  // Meta per trasa (faza 10).
  usePageMeta(
    'Terms of Service — Using Our Games & Apps',
    'The rules for using CrystalPlatforms games and apps: licensing, accounts, purchases, user conduct, intellectual property, liability and changes to terms.',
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
            <ProductSection index="01" title="Acceptance of Terms">
              <div className="leading-relaxed text-creu-fg-muted">
                <p>
                  By accessing and using CrystalPlatforms games, applications, and services, you
                  accept and agree to be bound by the terms and provision of this agreement. If you
                  do not agree to abide by the above, please do not use this service.
                </p>
              </div>
            </ProductSection>

            <ProductSection index="02" title="Use License">
              <div className="space-y-4 leading-relaxed text-creu-fg-muted">
                <p>
                  Permission is granted to temporarily download and use our games and applications
                  for personal, non-commercial transitory viewing only. Under this license you may
                  not:
                </p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>Modify or copy the materials</li>
                  <li>Use the materials for any commercial purpose</li>
                  <li>Attempt to decompile or reverse engineer any software</li>
                  <li>Remove any copyright or proprietary notations</li>
                  <li>Transfer the materials to another person</li>
                </ul>
              </div>
            </ProductSection>

            <ProductSection index="03" title="Accounts and Registration">
              <div className="leading-relaxed text-creu-fg-muted">
                <p>
                  When you create an account with us, you must provide information that is accurate,
                  complete, and current at all times. You are responsible for safeguarding the
                  password and for all activities that occur under your account.
                </p>
              </div>
            </ProductSection>

            <ProductSection index="04" title="User Conduct">
              <div className="space-y-4 leading-relaxed text-creu-fg-muted">
                <p>You agree not to use our services to:</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>Violate any laws or regulations</li>
                  <li>Infringe upon the rights of others</li>
                  <li>Transmit any harmful or malicious code</li>
                  <li>Engage in any fraudulent activity</li>
                  <li>Harass, abuse, or harm other users</li>
                  <li>Interfere with or disrupt the service</li>
                </ul>
              </div>
            </ProductSection>

            <ProductSection index="05" title="Purchases and Payments">
              <div className="leading-relaxed text-creu-fg-muted">
                <p>
                  If you wish to purchase any product or service made available through our
                  services, you may be asked to supply certain information relevant to your
                  purchase. All purchases are final unless otherwise stated. Prices are subject to
                  change without notice.
                </p>
              </div>
            </ProductSection>

            <ProductSection index="06" title="Intellectual Property">
              <div className="leading-relaxed text-creu-fg-muted">
                <p>
                  The service and its original content, features, and functionality are owned by
                  CrystalPlatforms and are protected by international copyright, trademark, patent,
                  trade secret, and other intellectual property laws.
                </p>
              </div>
            </ProductSection>

            <ProductSection index="07" title="Disclaimer">
              <div className="leading-relaxed text-creu-fg-muted">
                <p>
                  The materials on CrystalPlatforms&apos;s services are provided on an
                  &apos;as is&apos; basis. CrystalPlatforms makes no warranties, expressed or
                  implied, and hereby disclaims and negates all other warranties including, without
                  limitation, implied warranties or conditions of merchantability, fitness for a
                  particular purpose, or non-infringement of intellectual property or other
                  violation of rights.
                </p>
              </div>
            </ProductSection>

            <ProductSection index="08" title="Limitations of Liability">
              <div className="leading-relaxed text-creu-fg-muted">
                <p>
                  In no event shall CrystalPlatforms or its suppliers be liable for any damages
                  (including, without limitation, damages for loss of data or profit, or due to
                  business interruption) arising out of the use or inability to use the materials on
                  CrystalPlatforms&apos;s services.
                </p>
              </div>
            </ProductSection>

            <ProductSection index="09" title="Termination">
              <div className="leading-relaxed text-creu-fg-muted">
                <p>
                  We may terminate or suspend your account and access to the service immediately,
                  without prior notice or liability, for any reason whatsoever, including without
                  limitation if you breach the Terms.
                </p>
              </div>
            </ProductSection>

            <ProductSection index="10" title="Changes to Terms">
              <div className="leading-relaxed text-creu-fg-muted">
                <p>
                  We reserve the right to modify or replace these Terms at any time. If a revision
                  is material, we will provide at least 30 days notice prior to any new terms taking
                  effect.
                </p>
              </div>
            </ProductSection>

            <ProductSection index="11" title="Contact Information">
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
