import { Button, ErrorState } from '@crystalplatforms/creu'

interface ContentErrorProps {
  /** Ponawia pobranie content.json (wspólny store treści). */
  onRetry: () => void
}

/**
 * Przyjazny ekran błędu treści — zastępuje dawną pustkę, gdy pobranie
 * content.json się nie powiedzie. Nie pokazuje surowego błędu technicznego;
 * daje czytelną akcję następną krok: „spróbuj ponownie".
 */
export function ContentError({ onRetry }: ContentErrorProps) {
  return (
    <div
      role="alert"
      className="flex min-h-screen items-center justify-center bg-creu-bg px-4 text-creu-fg"
    >
      <ErrorState
        title="We couldn't load the content"
        description="This is usually a temporary network hiccup. Your connection or settings are most likely fine — it's worth one more try."
        action={
          <Button variant="accent" onClick={onRetry}>
            Try again
          </Button>
        }
      />
    </div>
  )
}
