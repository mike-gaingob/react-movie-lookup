import { ChevronLeft, ChevronRight, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import type { FeaturedMovie } from '../data/featuredMovies'
import { useFeaturedMovies } from '../hooks/useFeaturedMovies'
import { navigateToSearch } from '../hooks/useNavigation'
import { PosterImage } from './PosterImage'

type FilmCarouselProps = {
  movies: FeaturedMovie[]
}

export function FilmCarousel({ movies }: FilmCarouselProps) {
  const { movies: hydratedMovies, isLoading } = useFeaturedMovies(movies)
  const [activeIndex, setActiveIndex] = useState(0)
  const activeMovie = hydratedMovies[activeIndex]

  const nextIndex = useMemo(
    () => (activeIndex + 1) % hydratedMovies.length,
    [activeIndex, hydratedMovies.length],
  )

  function goToPrevious() {
    setActiveIndex((current) => (current === 0 ? hydratedMovies.length - 1 : current - 1))
  }

  function goToNext() {
    setActiveIndex((current) => (current + 1) % hydratedMovies.length)
  }

  if (!activeMovie) {
    return null
  }

  return (
    <section
      id="discover"
      className="mx-auto w-full max-w-7xl px-4 pb-16 pt-4 sm:px-6 sm:pb-20 lg:px-8"
      aria-label="Featured films"
    >
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-red-500/90">
            Featured searches
          </p>
          <h2 className="mt-2 font-['Manrope'] text-2xl font-black text-zinc-100 sm:text-3xl">Start with a mood.</h2>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            className="grid size-10 cursor-pointer place-items-center border border-white/10 text-zinc-300 transition hover:border-white/25 hover:bg-white/[0.055] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            onClick={goToPrevious}
            aria-label="Previous featured film"
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="grid size-10 cursor-pointer place-items-center border border-white/10 text-zinc-300 transition hover:border-white/25 hover:bg-white/[0.055] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            onClick={goToNext}
            aria-label="Next featured film"
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_360px]">
        <button
          type="button"
          className="group grid min-h-[420px] cursor-pointer overflow-hidden border border-white/10 bg-[#101012] text-left transition hover:border-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 sm:min-h-[480px]"
          onClick={() => navigateToSearch(activeMovie.query)}
        >
          <div className="relative h-full">
            <PosterImage
              key={`${activeMovie.title}-${activeMovie.poster ?? 'pending'}`}
              className="absolute inset-0 h-full w-full object-cover opacity-55 transition duration-500 group-hover:scale-[1.02] group-hover:opacity-65"
              fallbackClassName="absolute inset-0 h-full w-full"
              src={activeMovie.poster}
              alt={`${activeMovie.title} poster`}
              isLoading={isLoading}
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,#080809_0%,rgba(8,8,9,0.82)_34%,rgba(8,8,9,0.18)_100%)]" />
            <div className="relative flex h-full max-w-2xl flex-col justify-end p-5 sm:p-8 lg:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
                {activeMovie.label}
              </p>
              <h3 className="mt-3 font-['Manrope'] text-4xl font-black leading-none text-white sm:text-5xl lg:text-6xl">
                {activeMovie.title}
              </h3>
              <p className="mt-4 max-w-lg text-sm leading-6 text-zinc-300 sm:text-base">
                {activeMovie.description}
              </p>
              <span className="mt-7 inline-flex w-fit items-center gap-2 border border-white/15 bg-white/[0.04] px-4 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white transition group-hover:border-red-500/70 group-hover:bg-red-600/15">
                <Search className="size-4" aria-hidden="true" />
                Open results
              </span>
            </div>
          </div>
        </button>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
          {hydratedMovies.map((movie, index) => {
            const isActive = index === activeIndex

            return (
              <button
                key={movie.title}
                type="button"
                className={`grid min-h-24 cursor-pointer grid-cols-[56px_1fr] gap-3 border p-2 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 sm:grid-cols-[64px_1fr] ${
                  isActive
                    ? 'border-red-500/60 bg-red-600/10'
                    : 'border-white/10 bg-white/[0.025] hover:border-white/25 hover:bg-white/[0.05]'
                }`}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${movie.title}`}
              >
                <PosterImage
                  className="h-full min-h-20 w-full object-cover"
                  fallbackClassName="h-full min-h-20 w-full"
                  alt=""
                  src={movie.poster}
                  isLoading={isLoading}
                />
                <span className="min-w-0 self-center">
                  <span className="block truncate text-sm font-bold text-zinc-100">{movie.title}</span>
                  <span className="mt-1 block text-xs font-medium text-zinc-500">{movie.year}</span>
                  <span className="mt-2 hidden text-xs leading-5 text-zinc-400 sm:block lg:hidden xl:block">
                    {movie.label}
                  </span>
                </span>
              </button>
            )
          })}
          <button
            type="button"
            className="hidden min-h-24 cursor-pointer border border-white/10 bg-white/[0.025] p-4 text-left text-sm font-semibold text-zinc-300 transition hover:border-white/25 hover:bg-white/[0.05] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 lg:block"
            onClick={() => navigateToSearch(hydratedMovies[nextIndex].query)}
          >
            Search next: <span className="text-white">{hydratedMovies[nextIndex].title}</span>
          </button>
        </div>
      </div>
    </section>
  )
}
