import { useEffect } from 'react'
import { AppHeader } from './AppHeader'
import { FilmCarousel } from './FilmCarousel'
import { SearchBar } from './SearchBar'
import { SuggestionChips } from './SuggestionChips'
import { featuredMovies, suggestedSearches } from '../data/featuredMovies'

export function LandingPage() {
  useEffect(() => {
    if (window.location.hash !== '#discover') {
      return
    }

    window.requestAnimationFrame(() => {
      document.getElementById('discover')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }, [])

  return (
    <main className="min-h-screen overflow-hidden bg-[#080809] text-white">
      <AppHeader />
      <section className="relative px-4 pb-10 pt-28 sm:px-6 sm:pb-14 sm:pt-32 lg:px-8">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.035),transparent_34%),radial-gradient(circle_at_75%_12%,rgba(185,28,28,0.12),transparent_34%)]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-white/10" />

        <div className="relative mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(360px,0.58fr)] lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-red-500/90">
              CineStream Search
            </p>

            <h1 className="mt-5 text-balance font-['Manrope'] text-5xl font-black leading-[0.95] tracking-normal text-zinc-100 sm:text-6xl md:text-7xl">
              Find the film without the clutter.
            </h1>

            <p className="mt-6 max-w-2xl text-pretty text-base leading-7 text-zinc-400 sm:text-lg">
              Search titles, then move through precise results with posters, release context, cast hints, and readable summaries.
            </p>

            <div className="mt-9 max-w-2xl">
              <SearchBar />
              <div className="mt-5">
                <SuggestionChips suggestions={suggestedSearches.slice(0, 4)} />
              </div>
            </div>
          </div>

          <aside className="grid gap-3 border border-white/10 bg-white/[0.025] p-4 sm:grid-cols-3 lg:grid-cols-1">
            <div className="border border-white/10 bg-black/20 p-4">
              <p className="font-['Manrope'] text-2xl font-black text-white">12</p>
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-zinc-500">Results max</p>
            </div>
            <div className="border border-white/10 bg-black/20 p-4">
              <p className="font-['Manrope'] text-2xl font-black text-white">2</p>
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-zinc-500">Open APIs</p>
            </div>
            <div className="border border-white/10 bg-black/20 p-4">
              <p className="font-['Manrope'] text-2xl font-black text-white">Fast</p>
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-zinc-500">Focused lookup</p>
            </div>
          </aside>
        </div>
      </section>

      <FilmCarousel movies={featuredMovies} />
    </main>
  )
}
