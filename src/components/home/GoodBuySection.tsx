import { useContentData } from '../../hooks/useContentData'
import { ContentData } from '../../types/content'
import { Container, Heading } from '@crystalplatforms/creu'
import { IconStar } from '@tabler/icons-react'
import { Link } from 'react-router'

const ctaClass = 'creu-button creu-button--accent creu-button--lg'

/**
 * GoodBuy w szacie Creu (issue #101 + decyzje ownera 2026-12-15): zamykające
 * CTA strony głównej — gwiazdki, nagłówek i trzy przyciski produktowe
 * (Download umux / Download Klepai / Install ADM) z tablicy `ctas` w treści.
 * Podtytuł i cytat usunięte decyzją ownera.
 */
export function GoodBuySection() {
  const { goodBuy } = useContentData() as ContentData

  if (!goodBuy || !goodBuy.ctas || goodBuy.ctas.length === 0) return null

  return (
    <section className="bg-creu-bg">
      <Container maxWidth="lg" padding="lg">
        <div className="py-16 text-center">
          <div className="flex justify-center gap-1" aria-hidden="true">
            {[...Array(5)].map((_, i) => (
              <IconStar
                key={i}
                aria-hidden="true"
                className={`h-6 w-6 ${
                  i < Math.floor(goodBuy.rating) ? 'text-creu-accent' : 'text-creu-fg-muted/40'
                }`}
                fill="currentColor"
              />
            ))}
          </div>

          <Heading level={2} className="mt-4 text-3xl sm:text-4xl">
            {goodBuy.headline}
          </Heading>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {goodBuy.ctas.map((cta, index) =>
              cta.link.startsWith('/') ? (
                <Link key={index} to={cta.link} className={ctaClass}>
                  {cta.text}
                </Link>
              ) : (
                <a
                  key={index}
                  href={cta.link}
                  className={ctaClass}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {cta.text}
                </a>
              ),
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
