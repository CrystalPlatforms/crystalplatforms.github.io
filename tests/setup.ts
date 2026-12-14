/**
 * Stub localStorage — granica systemu (Web Storage API).
 *
 * Node 26 udostępnia eksperymentalny globalny localStorage wyłączony bez
 * flagi `--localstorage-file` (zwraca undefined + ExperimentalWarning),
 * a w tej konfiguracji jsdom też go nie wystawia. Testy motywu muszą
 * symulować trwałość wyboru — więc gdy storage jest niedostępny,
 * instalujemy minimalny, zgodny z interfejsem Storage stub.
 * Na Node 22 (CI) jsdom udostępnia prawdziwe localStorage — stub nie rusza.
 */
function installStorageStubIfNeeded(): void {
  const globalAny = globalThis as Record<string, unknown>
  const existing = globalAny.localStorage as Storage | undefined
  const usable =
    existing !== null &&
    typeof existing === 'object' &&
    typeof existing.getItem === 'function'

  if (usable) return

  const store = new Map<string, string>()
  const stub: Storage = {
    get length() {
      return store.size
    },
    clear: () => store.clear(),
    getItem: (key: string) => (store.has(key) ? (store.get(key) as string) : null),
    key: (index: number) => Array.from(store.keys())[index] ?? null,
    removeItem: (key: string) => {
      store.delete(key)
    },
    setItem: (key: string, value: string) => {
      store.set(key, String(value))
    },
  }

  Object.defineProperty(globalAny, 'localStorage', { value: stub, configurable: true })
  // Kod produkcyjny czyta window.localStorage — wystaw ten sam stub tam,
  // jeśli środowisko go nie udostępnia.
  const win = globalAny.window as (Window & { localStorage?: Storage }) | undefined
  if (win && (typeof win.localStorage !== 'object' || win.localStorage === null)) {
    Object.defineProperty(win, 'localStorage', { value: stub, configurable: true })
  }
}

installStorageStubIfNeeded()
