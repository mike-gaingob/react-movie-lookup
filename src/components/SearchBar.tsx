import { useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowRight, Search } from 'lucide-react'
import { navigateToSearch } from '../hooks/useNavigation'

type SearchBarProps = {
  defaultValue?: string
  variant?: 'hero' | 'results'
}

export function SearchBar({ defaultValue = '', variant = 'hero' }: SearchBarProps) {
  const [query, setQuery] = useState(defaultValue)
  const isHero = variant === 'hero'

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    navigateToSearch(query)
  }

  return (
    <form
      className={`group flex w-full items-center gap-2 border bg-white/[0.035] text-left shadow-[0_1px_0_rgba(255,255,255,0.04)_inset] transition focus-within:border-red-500/70 focus-within:bg-white/[0.055] ${
        isHero
          ? 'h-14 border-white/10 px-4 sm:h-16 sm:px-5'
          : 'h-12 border-white/10 px-3 sm:h-14 sm:px-4'
      }`}
      onSubmit={handleSubmit}
      role="search"
    >
      <Search className="size-5 shrink-0 text-zinc-500 transition group-focus-within:text-zinc-200" aria-hidden="true" />
      <label className="sr-only" htmlFor={`movie-search-${variant}`}>
        Search movies
      </label>
      <input
        id={`movie-search-${variant}`}
        className="min-w-0 flex-1 bg-transparent text-sm font-medium text-white outline-none placeholder:text-zinc-600 sm:text-base"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Title, actor, or director..."
        autoComplete="off"
      />
      <button
        type="submit"
        className="grid size-10 shrink-0 cursor-pointer place-items-center bg-red-600 text-white transition hover:bg-red-500 active:scale-95 disabled:cursor-not-allowed disabled:bg-zinc-900 disabled:text-zinc-600"
        disabled={!query.trim()}
        aria-label="Search"
      >
        <ArrowRight className="size-4" aria-hidden="true" />
      </button>
    </form>
  )
}
