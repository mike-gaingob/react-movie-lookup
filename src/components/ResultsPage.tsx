import { AlertCircle, Loader2, SearchX } from 'lucide-react'
import type { ReactNode } from 'react'
import { AppHeader } from './AppHeader'
import { MovieCard } from './MovieCard'
import { SearchBar } from './SearchBar'
import { SuggestionChips } from './SuggestionChips'
import { suggestedSearches } from '../data/featuredMovies'
import { useMovieSearch } from '../hooks/useMovieSearch'

type ResultsPageProps = {
  initialQuery: string
}

export function ResultsPage({ initialQuery }: ResultsPageProps) {
  const { data, error, isLoading } = useMovieSearch(initialQuery)
  const resultLabel = data.length === 1 ? 'result' : 'results'

  return (
    <main className="min-h-screen bg-[#080809] text-white">
      <AppHeader compact />
      <section className="border-b border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.035),transparent_70%)] px-4 pb-8 pt-24 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-red-500/90">Search results</p>
          <div className="mt-3 grid gap-6 lg:grid-cols-[1fr_460px] lg:items-end">
            <div>
              <h1 className="text-balance font-['Manrope'] text-4xl font-black leading-none text-zinc-100 sm:text-5xl">
                {initialQuery ? initialQuery : 'Start a search'}
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-zinc-400">
                Title matches from FM-DB, enriched with clean summaries from Wikipedia.
              </p>
            </div>
            <SearchBar defaultValue={initialQuery} variant="results" />
          </div>
        </div>
      </section>

      <section className="px-4 py-7 sm:px-6 sm:py-9 lg:px-8">
        <div className="mx-auto grid w-full max-w-7xl gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div>
          {isLoading ? (
            <StatusState
              icon={<Loader2 className="size-6 animate-spin" aria-hidden="true" />}
              title="Searching the catalog"
              message="Pulling title matches and matching descriptions."
            />
          ) : null}

          {!isLoading && error ? (
            <StatusState
              icon={<AlertCircle className="size-6" aria-hidden="true" />}
              title="Search unavailable"
              message={error}
            />
          ) : null}

          {!isLoading && !error && initialQuery && data.length === 0 ? (
            <StatusState
              icon={<SearchX className="size-6" aria-hidden="true" />}
              title="No titles found"
              message="Try a shorter title, another spelling, or the name of an actor."
            />
          ) : null}

          {!isLoading && !error && data.length > 0 ? (
            <>
              <div className="mb-4 flex items-center justify-between gap-4">
                <p className="text-sm font-semibold text-zinc-400">
                  Showing <span className="text-white">{data.length}</span> {resultLabel}
                </p>
                <p className="hidden text-xs font-semibold uppercase tracking-[0.18em] text-zinc-600 sm:block">
                  FM-DB + Wikipedia
                </p>
              </div>
              <div className="grid gap-3 xl:grid-cols-2">
                {data.map((movie) => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>
            </>
          ) : null}
          </div>

          <aside className="h-fit border border-white/10 bg-white/[0.025] p-4 lg:sticky lg:top-24">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">Try next</p>
            <div className="mt-4">
              <SuggestionChips suggestions={suggestedSearches} />
            </div>
          </aside>
        </div>
      </section>
    </main>
  )
}

type StatusStateProps = {
  icon: ReactNode
  title: string
  message: string
}

function StatusState({ icon, title, message }: StatusStateProps) {
  return (
    <div className="mx-auto grid min-h-72 max-w-xl place-items-center border border-white/10 bg-white/[0.025] p-8 text-center">
      <div>
        <div className="mx-auto grid size-12 place-items-center border border-white/10 bg-white/[0.035] text-red-500">
          {icon}
        </div>
        <h2 className="mt-5 font-['Manrope'] text-2xl font-black text-white">{title}</h2>
        <p className="mt-3 text-sm leading-6 text-zinc-400">{message}</p>
      </div>
    </div>
  )
}
