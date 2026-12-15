import { useContentData } from '../../hooks/useContentData'
import { ContentData } from '../../types/content'
import { getIconComponent } from '../../utils/helpers'
import { Container, Heading, StatCard } from '@crystalplatforms/creu'
import { Link } from 'react-router'

const ctaClass = 'creu-button creu-button--accent creu-button--lg'

/**
 * SocialProof jako pasek faktów (faza redesignu — issue #101).
 * Wymyślone opinie z ocenami zniknęły (LEGAL zakazuje fake reviews) — sekcja
 * pokazuje weryfikowalne liczby o studiu (gry / aplikacje / open-source) prosto
 * z content.json. CTA bez zmian wobec stanu sprzed fazy.
 */
export function SocialProofSection() {
  const { socialProof } = useContentData() as ContentData

  if (!socialProof || !socialProof.facts || socialProof.facts.length === 0) return null

  const CtaIcon = getIconComponent(socialProof.ctaIcon)

  return (
    <section className="bg-creu-bg">
      <Container maxWidth="xl" padding="lg">
        <div className="py-12 sm:py-16">
          <Heading level={2} className="text-center text-3xl sm:text-4xl">
            {socialProof.headline}
          </Heading>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {socialProof.facts.map((fact, index) => {
              const IconComponent = getIconComponent(fact.icon)

              return (
                <StatCard
                  key={index}
                  label={fact.label}
                  value={fact.value}
                  icon={<IconComponent aria-hidden="true" className="h-5 w-5 text-creu-accent" />}
                  variant="raised"
                />
              )
            })}
          </div>

          <div className="mt-10 flex justify-center">
            {socialProof.ctaLink.startsWith('/') ? (
              <Link to={socialProof.ctaLink} className={ctaClass}>
                <CtaIcon aria-hidden="true" className="h-5 w-5" />
                {socialProof.ctaText}
              </Link>
            ) : (
              <a
                href={socialProof.ctaLink}
                className={ctaClass}
                target="_blank"
                rel="noopener noreferrer"
              >
                <CtaIcon aria-hidden="true" className="h-5 w-5" />
                {socialProof.ctaText}
              </a>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
