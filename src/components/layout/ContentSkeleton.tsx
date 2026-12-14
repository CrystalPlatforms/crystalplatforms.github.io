import { Skeleton } from '@crystalplatforms/creu'

/**
 * Skeleton treści — szkielet w kształcie docelowego układu strony głównej
 * (AppBar → Hero → karty → stopka), renderowany zamiast pustki, dopóki
 * content.json się pobiera. `aria-busy` + `role="status"` komunikują
 * czytnikom ekranu, że strona jest w trakcie ładowania.
 */
export function ContentSkeleton() {
  return (
    <div role="status" aria-busy="true" className="min-h-screen bg-creu-bg text-creu-fg">
      <span className="sr-only">Loading content…</span>

      {/* AppBar: logo + nawigacja */}
      <div className="border-b border-creu-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Skeleton width={180} height={40} />
          <div className="hidden items-center gap-2 md:flex">
            <Skeleton width={72} height={32} />
            <Skeleton width={88} height={32} />
            <Skeleton width={64} height={32} />
            <Skeleton width={80} height={32} />
          </div>
          <Skeleton width={120} height={32} className="md:hidden" />
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero: dwie linie nagłówka + opis + dwa CTA */}
        <div className="flex flex-col items-start gap-4 py-16 sm:py-24">
          <Skeleton width={220} height={40} />
          <Skeleton width={340} height={40} />
          <Skeleton width={480} height={16} />
          <Skeleton width={420} height={16} />
          <div className="mt-4 flex gap-3">
            <Skeleton width={180} height={44} />
            <Skeleton width={140} height={44} />
          </div>
        </div>

        {/* Karty sekcji: trzy kolumny */}
        <div className="grid gap-6 pb-16 sm:grid-cols-3">
          <Skeleton width="100%" height={140} />
          <Skeleton width="100%" height={140} />
          <Skeleton width="100%" height={140} />
        </div>

        {/* Siatka produktów */}
        <div className="grid gap-6 pb-24 sm:grid-cols-2 lg:grid-cols-3">
          <Skeleton width="100%" height={180} />
          <Skeleton width="100%" height={180} />
          <Skeleton width="100%" height={180} />
        </div>
      </div>

      {/* Stopka */}
      <div className="border-t border-creu-border py-6">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Skeleton width={260} height={14} />
        </div>
      </div>
    </div>
  )
}
