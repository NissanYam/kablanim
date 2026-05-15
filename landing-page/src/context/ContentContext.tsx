import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { parseSiteContent } from '../lib/contentSchema'
import type { SiteContent } from '../types/content'

const CONTENT_URL = '/data/content.json'

type ContentState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; content: SiteContent }

type ContentContextValue = {
  content: SiteContent | null
  loading: boolean
  error: string | null
  reload: () => void
}

const ContentContext = createContext<ContentContextValue | null>(null)

async function fetchContent(): Promise<SiteContent> {
  const response = await fetch(CONTENT_URL, { cache: 'no-cache' })

  if (!response.ok) {
    throw new Error(`Failed to load content (${response.status})`)
  }

  const data: unknown = await response.json()
  return parseSiteContent(data)
}

export function ContentProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ContentState>({ status: 'loading' })
  const [reloadKey, setReloadKey] = useState(0)

  const reload = useCallback(() => {
    setState({ status: 'loading' })
    setReloadKey((key) => key + 1)
  }, [])

  useEffect(() => {
    let cancelled = false

    fetchContent()
      .then((content) => {
        if (!cancelled) {
          setState({ status: 'ready', content })
          document.title = `${content.siteMeta.brandName} | קבלו הצעה עכשיו`
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          const message =
            err instanceof Error ? err.message : 'Failed to load site content'
          setState({ status: 'error', message })
        }
      })

    return () => {
      cancelled = true
    }
  }, [reloadKey])

  const value = useMemo<ContentContextValue>(() => {
    if (state.status === 'ready') {
      return { content: state.content, loading: false, error: null, reload }
    }
    if (state.status === 'error') {
      return { content: null, loading: false, error: state.message, reload }
    }
    return { content: null, loading: true, error: null, reload }
  }, [state, reload])

  return (
    <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
  )
}

export function useContent(): ContentContextValue {
  const context = useContext(ContentContext)
  if (!context) {
    throw new Error('useContent must be used within ContentProvider')
  }
  return context
}

export function useSiteContent(): SiteContent {
  const { content, loading, error } = useContent()
  if (loading) {
    throw new Error('useSiteContent called while content is still loading')
  }
  if (error || !content) {
    throw new Error(error ?? 'Site content is not available')
  }
  return content
}
