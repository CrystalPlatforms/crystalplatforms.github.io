import { useContentData } from '../../hooks/useContentData'
import { ContentData } from '../../types/content'
import { Accordion, AccordionItem, Container, Heading } from '@crystalplatforms/creu'

/**
 * FAQ w szacie Creu (faza redesignu — issue #101). Dwupoziomowy Accordion:
 * kategorie rozwijane, w nich pytania z odpowiedziami. Zachowanie bez zmian
 * wobec stanu sprzed fazy — wiele sekcji może być otwartych jednocześnie
 * (type="multiple"), treść 1:1 z content.json. Stary płaski format (items
 * bez categories) dalej obsługiwany.
 *
 * Nagłówek jest domyślnie h2 (sekcja strony głównej); osamotniona strona /faq
 * podnosi go do h1 (headingLevel — issue #104), by mieć jedną hierarchię.
 */
export function FAQSection({ headingLevel = 2 }: { headingLevel?: 1 | 2 }) {
  const { faq } = useContentData() as ContentData

  if (!faq) return null

  const hasCategories = faq.categories && faq.categories.length > 0
  const hasItems = faq.items && faq.items.length > 0

  if (!hasCategories && !hasItems) return null

  return (
    <section className="bg-creu-bg">
      <Container maxWidth="md" padding="lg">
        <div className="py-12 sm:py-16">
          <Heading level={headingLevel} className="text-center text-3xl sm:text-4xl">
            {faq.headline}
          </Heading>

          {hasCategories ? (
            <Accordion type="multiple" className="mt-10">
              {faq.categories!.map((category, categoryIndex) => (
                <AccordionItem
                  key={categoryIndex}
                  value={`category-${categoryIndex}`}
                  title={category.name}
                  titleAs="h3"
                >
                  <Accordion type="multiple" variant="plain">
                    {category.items.map((item, itemIndex) => (
                      <AccordionItem
                        key={itemIndex}
                        value={`item-${categoryIndex}-${itemIndex}`}
                        title={item.question}
                        titleAs="h4"
                      >
                        <p className="text-creu-fg-muted">{item.answer}</p>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            // Fallback: stary format bez kategorii.
            <Accordion type="multiple" className="mt-10">
              {faq.items!.map((item, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  title={item.question}
                  titleAs="h3"
                >
                  <p className="text-creu-fg-muted">{item.answer}</p>
                </AccordionItem>
              ))}
            </Accordion>
          )}
        </div>
      </Container>
    </section>
  )
}
