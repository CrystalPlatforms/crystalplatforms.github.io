import { useContentData } from '../../hooks/useContentData'
import { ContentData } from '../../types/content'
import { getIconComponent } from '../../utils/helpers'
import {
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  CardMedia,
  Container,
  Heading,
} from '@crystalplatforms/creu'
import { Link } from 'react-router'

// Przyciski kart: niższe po korekcie ownera (wysokość 48px), szerokość
// zostaje z wersji 2× (padding poziomy 32px) — napisy i ikona bez zmian.
// Nadpisanie klasy size przez Tailwind działa, bo index.css (utilities)
// wczytywane są po creu.css (wzorzec z pilota).
const ctaClass =
  'creu-button creu-button--accent creu-button--md h-[48px] px-8'
const disabledCtaClass =
  'creu-button creu-button--bordered creu-button--md h-[48px] px-8 cursor-not-allowed'

/**
 * Products Showcase w szacie Creu (faza 3 redesignu — issue #100).
 * Treść 1:1 z content.json; cele linków bez zmian (wewnętrzne przez react-router —
 * hrefy #/, zewnętrzne w nowej karcie z rel="noopener noreferrer").
 * Band CardMedia ma sztywną wysokość, więc miejsce pod obraz jest zarezerwowane
 * zanim obraz dojdzie — zero przesunięcia układu (CLS) przy ładowaniu.
 */
export function ProductsShowcase() {
  const { productsShowcase } = useContentData() as ContentData

  if (!productsShowcase || !productsShowcase.items || productsShowcase.items.length === 0)
    return null

  return (
    <section className="bg-creu-bg">
      <Container maxWidth="xl" padding="lg">
        <div className="py-12 sm:py-16">
          <Heading level={2} className="text-center text-3xl sm:text-4xl">
            {productsShowcase.headline}
          </Heading>

          <div className="mt-10 grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
            {productsShowcase.items.map((product, index) => {
              const IconComponent = getIconComponent(product.icon)

              return (
                <Card key={index} variant="bordered" hoverable className="flex h-full flex-col">
                  <CardMedia
                    src={product.imageUrl}
                    alt={product.title}
                    height={180}
                  >
                    {/* Produkt bez podglądu — ten sam sztywny pas, ikona zamiast zdjęcia. */}
                    <div className="flex h-full w-full items-center justify-center p-6">
                      <IconComponent aria-hidden="true" className="h-16 w-16 text-creu-fg-muted" />
                    </div>
                  </CardMedia>

                  <CardHeader title={product.title} titleAs="h3" className="items-center text-center" />
                  <CardBody className="text-center" />

                  <CardFooter justify="end" className="justify-center">
                    {product.buttonLink ? (
                      product.buttonLink.startsWith('/') ? (
                        <Link to={product.buttonLink} className={ctaClass}>
                          <IconComponent aria-hidden="true" className="h-4 w-4" />
                          {product.buttonText}
                        </Link>
                      ) : (
                        <a
                          href={product.buttonLink}
                          className={ctaClass}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <IconComponent aria-hidden="true" className="h-4 w-4" />
                          {product.buttonText}
                        </a>
                      )
                    ) : (
                      <span className={disabledCtaClass}>
                        <IconComponent aria-hidden="true" className="h-4 w-4" />
                        {product.buttonText}
                      </span>
                    )}
                  </CardFooter>
                </Card>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}
