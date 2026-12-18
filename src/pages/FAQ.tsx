import { FAQSection } from '../components/home/FAQSection'
import { usePageMeta } from '../hooks/usePageMeta'

/**
 * Strona /faq (faza 8 — issue #104): ten sam Accordion co sekcja na stronie
 * głównej, ale z nagłówkiem podniesionym do h1 (samodzielna strona = jedna
 * hierarchia nagłówków). Treść 1:1 z content.json, bez zmian.
 */
export function FAQ() {
  // Meta per trasa (faza 10).
  usePageMeta(
    'FAQ — Answers About Our Games & Apps',
    'Quick answers about CrystalPlatforms: what our games and apps are, whether they cost anything, where releases live and how to reach us when help is needed.',
  )

  return (
    <main className="flex-grow">
      <FAQSection headingLevel={1} />
    </main>
  )
}
