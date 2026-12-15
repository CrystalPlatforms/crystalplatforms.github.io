import { useContentData } from '../../hooks/useContentData'
import { ContentData } from '../../types/content'
import { getIconComponent } from '../../utils/helpers'
import { Card, CardBody, CardHeader, Container, Heading, Text } from '@crystalplatforms/creu'

/**
 * Features w szacie Creu (faza 3 redesignu — issue #100).
 * Treść 1:1 z content.json (headline, subheadline, items: icon/title/description) —
 * bez zmian wobec stanu sprzed restylizacji.
 */
export function FeaturesSection() {
  const { features } = useContentData() as ContentData

  if (!features || !features.items || features.items.length === 0) return null

  return (
    <section className="bg-creu-bg">
      <Container maxWidth="xl" padding="lg">
        <div className="py-12 sm:py-16">
          <div className="sm:mx-auto sm:max-w-2xl sm:text-center">
            <Heading level={2} className="text-3xl sm:text-4xl">
              {features.headline}
            </Heading>
            {features.subheadline && (
              <Text tone="muted" className="mt-3">
                {features.subheadline}
              </Text>
            )}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {features.items.map((feature, index) => {
              const IconComponent = getIconComponent(feature.icon)

              return (
                <Card key={index} variant="bordered" hoverable className="h-full">
                  <CardHeader
                    leading={<IconComponent aria-hidden="true" className="h-6 w-6 text-creu-accent" />}
                    title={feature.title}
                    titleAs="h3"
                  />
                  <CardBody>
                    <Text tone="muted">{feature.description}</Text>
                  </CardBody>
                </Card>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}
