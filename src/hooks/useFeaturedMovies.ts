import { useEffect, useState } from 'react'
import type { FeaturedMovie } from '../data/featuredMovies'

type ImdbMovie = {
  '#TITLE'?: string
  '#YEAR'?: number
  '#IMG_POSTER'?: string
}

type ImdbSearchResponse = {
  description?: ImdbMovie[]
}

type FeaturedMovieState = {
  movies: FeaturedMovie[]
  isLoading: boolean
}

const IMDB_SEARCH_URL = 'https://imdb.iamidiotareyoutoo.com/search'
const posterCache = new Map<string, string>()

async function getPoster(movie: FeaturedMovie, signal: AbortSignal) {
  const cachedPoster = posterCache.get(movie.query)

  if (cachedPoster) {
    return cachedPoster
  }

  const response = await fetch(
    `${IMDB_SEARCH_URL}?q=${encodeURIComponent(movie.query)}`,
    { signal },
  )

  if (!response.ok) {
    return undefined
  }

  const data = (await response.json()) as ImdbSearchResponse
  const exactYear = Number(movie.year)
  const matches = data.description ?? []
  const exactMatch = matches.find(
    (item) =>
      item['#IMG_POSTER'] &&
      item['#YEAR'] === exactYear &&
      item['#TITLE']?.toLowerCase() === movie.title.toLowerCase(),
  )
  const yearMatch = matches.find(
    (item) => item['#IMG_POSTER'] && item['#YEAR'] === exactYear,
  )
  const firstPoster = matches.find((item) => item['#IMG_POSTER'])
  const poster = exactMatch?.['#IMG_POSTER'] ?? yearMatch?.['#IMG_POSTER'] ?? firstPoster?.['#IMG_POSTER']

  if (poster) {
    posterCache.set(movie.query, poster)
  }

  return poster
}

export function useFeaturedMovies(baseMovies: FeaturedMovie[]): FeaturedMovieState {
  const [state, setState] = useState<FeaturedMovieState>({
    movies: baseMovies,
    isLoading: true,
  })

  useEffect(() => {
    const controller = new AbortController()

    async function loadFeaturedPosters() {
      const movies = await Promise.all(
        baseMovies.map(async (movie) => ({
          ...movie,
          poster: movie.poster ?? (await getPoster(movie, controller.signal)),
        })),
      )

      setState({ movies, isLoading: false })
    }

    void loadFeaturedPosters().catch((error) => {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return
      }

      setState({ movies: baseMovies, isLoading: false })
    })

    return () => controller.abort()
  }, [baseMovies])

  return state
}
