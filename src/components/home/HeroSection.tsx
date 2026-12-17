import { useContentData } from '../../hooks/useContentData'
import { ContentData } from '../../types/content'
import { Link } from 'react-router'
import { Container, Heading } from '@crystalplatforms/creu'

const ctaPrimaryClass = 'creu-button creu-button--accent creu-button--lg'
const ctaSecondaryClass = 'creu-button creu-button--bordered creu-button--lg'

/**
 * Hero w szacie Creu (faza 2 redesignu — pilot; obraz od issue #110).
 * Treść pochodzi 1:1 z content.json (headline, headlineAccent, ctaText, ctaLink);
 * cele CTA identyczne jak wcześniej — wewnętrzne przez react-router (linki #/),
 * zewnętrzne w nowej karcie z rel="noopener noreferrer".
 *
 * Od issue #110 hero jest dwukolumnowe na desktopie: tekst „Welcome to …"
 * po lewej, banner marki po prawej (pod navbar, obok tekstu powitalnego);
 * na węższych ekranach banner wchodzi pod treść, wyśrodkowany. Warianty pod
 * motyw przełączają klasy logo-theme-* (ten sam mechanizm co logotypy stron
 * produktowych) — obraz jest dekoracyjny (nazwę czyta h1).
 */
export function HeroSection() {
    const { hero } = useContentData() as ContentData

    if (!hero) return null

    return (
        <section className="bg-creu-bg">
            <Container maxWidth="xl" padding="lg">
                <div className="grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-2 lg:gap-12 lg:py-32">
                    <div className="flex flex-col gap-6">
                        <div className="sm:text-center lg:text-left">
                            <Heading
                                level={1}
                                className="text-4xl leading-tight font-bold tracking-tight sm:text-5xl md:text-6xl"
                            >
                                <span className="block text-creu-fg">{hero.headline}</span>
                                <span className="block text-creu-accent">{hero.headlineAccent}</span>
                            </Heading>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-4 lg:justify-start">
                            <div>
                                {hero.ctaLink.startsWith('/') ? (
                                    <Link to={hero.ctaLink} className={ctaPrimaryClass}>
                                        {hero.ctaText}
                                    </Link>
                                ) : (
                                    <a
                                        href={hero.ctaLink}
                                        className={ctaPrimaryClass}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        {hero.ctaText}
                                    </a>
                                )}
                            </div>
                            <div>
                                <Link to="/contact" className={ctaSecondaryClass}>
                                    Contact
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Banner marki pod motyw (issue #110) — dekoracyjny, nazwę czyta h1. */}
                    <div className="logo-theme-dark mx-auto w-full max-w-xl lg:mx-0 lg:justify-self-end">
                        <img
                            src="/images/crs-banner-trans.png"
                            alt=""
                            aria-hidden="true"
                            className="h-auto w-full"
                            width={600}
                            height={337}
                            loading="eager"
                        />
                    </div>
                    <div className="logo-theme-light mx-auto w-full max-w-xl lg:mx-0 lg:justify-self-end">
                        <img
                            src="/images/crs-banner-light-trans.png"
                            alt=""
                            aria-hidden="true"
                            className="h-auto w-full"
                            width={600}
                            height={337}
                            loading="eager"
                        />
                    </div>
                </div>
            </Container>
        </section>
    )
}
