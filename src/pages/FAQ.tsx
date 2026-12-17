import { FAQSection } from '../components/home/FAQSection'

/**
 * Strona /faq (faza 8 — issue #104): ten sam Accordion co sekcja na stronie
 * głównej, ale z nagłówkiem podniesionym do h1 (samodzielna strona = jedna
 * hierarchia nagłówków). Treść 1:1 z content.json, bez zmian.
 */
export function FAQ() {
  return (
    <main className="flex-grow">
      <FAQSection headingLevel={1} />
    </main>
  )
}
