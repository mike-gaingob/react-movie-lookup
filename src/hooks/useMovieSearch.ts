import { useEffect, useState } from 'react'

type ImdbMovie = {
  '#TITLE'?: string
  '#YEAR'?: number
  '#IMDB_ID'?: string
  '#RANK'?: number
  '#ACTORS'?: string
  '#AKA'?: string
  '#IMDB_URL'?: string
  '#IMG_POSTER'?: string
}

type ImdbSearchResponse = {
  ok?: boolean
  description?: ImdbMovie[]
  error_code?: number
}

type WikiSummary = {
  extract?: string
  thumbnail?: {
    source?: string
  }
  content_urls?: {
    desktop?: {
      page?: string
    }
  }
}

export type MovieResult = {
  id: string
  title: string
  year?: number
  rank?: number
  actors?: string
  aka?: string
  imdbUrl?: string
  poster?: string
  description: string
  descriptionUrl?: string
}

type MovieSearchState = {
  data: MovieResult[]
  error: string
  isLoading: boolean
}

const IMDB_SEARCH_URL = 'https://imdb.iamidiotareyoutoo.com/search'
const WIKI_SUMMARY_URL = 'https://en.wikipedia.org/api/rest_v1/page/summary'
const IDLE_SEARCH_STATE: MovieSearchState = {
  data: [],
  error: '',
  isLoading: false,
}

async function fetchJson<T>(url: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal })

  if (!response.ok) {
    throw new Error(`Request failed with ${response.status}`)
  }

  return response.json() as Promise<T>
}

function normalizeMovie(movie: ImdbMovie, index: number): MovieResult | null {
  const title = movie['#TITLE']?.trim()

  if (!title) {
    return null
  }

  return {
    id: movie['#IMDB_ID'] ?? `${title}-${movie['#YEAR'] ?? index}`,
    title,
    year: movie['#YEAR'],
    rank: movie['#RANK'],
    actors: movie['#ACTORS'],
    aka: movie['#AKA'],
    imdbUrl: movie['#IMDB_URL'],
    poster: movie['#IMG_POSTER'],
    description: '',
  }
}

async function getMovieDescription(movie: MovieResult, signal: AbortSignal) {
  const titles = [
    movie.year ? `${movie.title} (${movie.year} film)` : `${movie.title} film`,
    movie.title,
  ]

  for (const title of titles) {
    try {
      const summary = await fetchJson<WikiSummary>(
        `${WIKI_SUMMARY_URL}/${encodeURIComponent(title)}`,
        signal,
      )

      if (summary.extract) {
        return {
          description: summary.extract,
          descriptionUrl: summary.content_urls?.desktop?.page,
          poster: movie.poster || summary.thumbnail?.source,
        }
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        throw error
      }
    }
  }

  return {
    description:
      'A verified synopsis is not available yet, but IMDb has matching title information for this result.',
    descriptionUrl: undefined,
    poster: movie.poster,
  }
}

async function enrichMovie(movie: MovieResult, signal: AbortSignal) {
  const metadata = await getMovieDescription(movie, signal)

  return {
    ...movie,
    ...metadata,
  }
}

export function useMovieSearch(query: string): MovieSearchState {
  const [state, setState] = useState<MovieSearchState>(IDLE_SEARCH_STATE)
  const searchTerm = query.trim()

  useEffect(() => {
    if (!searchTerm) {
      return
    }

    const controller = new AbortController()

    async function searchMovies() {
      setState({ data: [], error: '', isLoading: true })

      try {
        const imdbData = await fetchJson<ImdbSearchResponse>(
          `${IMDB_SEARCH_URL}?q=${encodeURIComponent(searchTerm)}`,
          controller.signal,
        )

        const movies = (imdbData.description ?? [])
          .map(normalizeMovie)
          .filter((movie): movie is MovieResult => Boolean(movie))
          .slice(0, 12)

        const enrichedMovies = await Promise.all(
          movies.map((movie) => enrichMovie(movie, controller.signal)),
        )

        setState({ data: enrichedMovies, error: '', isLoading: false })
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') {
          return
        }

        setState({
          data: [],
          error: 'The search service is taking a break. Try a different title or search again in a moment.',
          isLoading: false,
        })
      }
    }

    void searchMovies()

    return () => controller.abort()
  }, [searchTerm])

  return searchTerm ? state : IDLE_SEARCH_STATE
}
