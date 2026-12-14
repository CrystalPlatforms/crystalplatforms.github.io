import { useCallback, useSyncExternalStore } from 'react'
import { ContentData } from '../types/content'

/**
 * Wspólny store treści (content.json):
 *  - JEDNO pobranie na aplikację (wcześniej każdy komponent fetchował osobno),
 *  - jawny status ładowania — `useContentStatus()` steruje skeletonem/błędem,
 *  - `retry()` pobiera ponownie po nieudanym fetchu.
 *
 * `useContentData()` zachowuje dotychczasowy kształt (zwraca ContentData,
 * pusty obiekt zanim dane przyjdą), więc komponenty sekcji nie zmieniają
 * wywołania — warstwa wizualna fazy 1 nie dotyka starych sekcji.
 */

export type ContentStatus = 'loading' | 'ready' | 'error'

const EMPTY_CONTENT: ContentData = {} as ContentData

let data: ContentData | null = null
let status: ContentStatus = 'loading'
let started = false
let controller: AbortController | null = null
const listeners = new Set<() => void>()

function emit() {
  listeners.forEach((listener) => listener())
}

function fetchContent(announceLoading: boolean) {
  controller?.abort()
  controller = new AbortController()
  const { signal } = controller

  if (announceLoading) {
    status = 'loading'
    emit()
  }

  fetch('/content.json', { signal })
    .then((response) => {
      if (!response.ok) {
        throw new Error('Failed to fetch content data')
      }
      return response.json()
    })
    .then((json: ContentData) => {
      if (signal.aborted) return
      data = json
      status = 'ready'
    })
    .catch((error: unknown) => {
      if (signal.aborted || (error as { name?: string })?.name === 'AbortError') return
      console.error('Error fetching content data:', error)
      status = 'error'
    })
    .finally(() => {
      if (!signal.aborted) emit()
    })
}

function ensureStarted() {
  if (!started) {
    started = true
    fetchContent(false)
  }
}

function subscribe(listener: () => void): () => void {
  ensureStarted()
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function getDataSnapshot(): ContentData {
  return data ?? EMPTY_CONTENT
}

function getStatusSnapshot(): ContentStatus {
  return status
}

/** Dane treści (stary interfejs — pusty obiekt, zanim content.json przyjdzie). */
export function useContentData(): ContentData {
  return useSyncExternalStore(subscribe, getDataSnapshot)
}

/** Status pobierania treści + funkcja ponowienia (dla stanów ładowania/błędu). */
export function useContentStatus(): { status: ContentStatus; retry: () => void } {
  const retry = useCallback(() => {
    fetchContent(true)
  }, [])
  const currentStatus = useSyncExternalStore(subscribe, getStatusSnapshot)
  return { status: currentStatus, retry }
}
