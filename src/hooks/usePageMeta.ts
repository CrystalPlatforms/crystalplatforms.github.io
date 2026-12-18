import { useEffect } from 'react'

/**
 * Per-page meta (faza 10 redesignu — issue #107): tytuł i opis dokumentu
 * ustawiane per trasa. Konwencja tytułów „<temat strony> | CrystalPlatforms"
 * (nazwa marki zgodna z rebrandem 2026-12-14 i guardem rebrand), opisy
 * 150–160 znaków pisane pod daną stronę; wartości domyślne dla tras bez
 * dedykowanego opisu. Meta nie dotyka treści widocznej na stronie.
 */

export const SITE_NAME = 'CrystalPlatforms'

/** Tytuł domyślny — ten sam, co statyczny <title> w index.html. */
export const DEFAULT_PAGE_TITLE = 'CrystalPlatforms'

/** Opis domyślny (150–160 znaków) — strona główna i trasy bez dedykowanego opisu. */
export const DEFAULT_PAGE_DESCRIPTION =
  'CrystalPlatforms builds free browser games and open-source apps — play arcade hits like School\'s Out!, explore tools like umux, and follow an indie studio.'

/** Tytuł strony z tematu: „<temat> | CrystalPlatforms" albo tytuł domyślny. */
export function buildPageTitle(topic?: string): string {
  return topic ? `${topic} | ${SITE_NAME}` : DEFAULT_PAGE_TITLE
}

function getMetaDescription(): string | null {
  return (
    document
      .querySelector<HTMLMetaElement>('meta[name="description"]')
      ?.getAttribute('content') ?? null
  )
}

function setMetaDescription(content: string): void {
  let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]')
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute('name', 'description')
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

/**
 * Ustawia <title> i meta description dla bieżącej trasy. Hook wołaj na samej
 * górze komponentu strony (przed ewentualnymi wczesnymi returnami) — sam radzi
 * sobie z danymi, które jeszcze się ładują (póki argumenty są undefined,
 * obowiązują wartości domyślne).
 *
 * Zero wycieków między trasami: przy zmianie argumentów i przy odmontowaniu
 * przywraca poprzednie wartości, więc po wyjściu ze strony wraca stan z
 * index.html (a wejście na kolejną trasę i tak nadpisze oba pola).
 */
export function usePageMeta(topic?: string, description?: string): void {
  const title = buildPageTitle(topic)
  const metaDescription = description ?? DEFAULT_PAGE_DESCRIPTION

  useEffect(() => {
    const previousTitle = document.title
    const previousDescription = getMetaDescription()

    document.title = title
    setMetaDescription(metaDescription)

    return () => {
      document.title = previousTitle
      if (previousDescription !== null) {
        setMetaDescription(previousDescription)
      }
    }
  }, [title, metaDescription])
}
