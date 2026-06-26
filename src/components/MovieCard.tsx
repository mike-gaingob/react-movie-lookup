import { ExternalLink, Star, Users } from 'lucide-react'
import type { MovieResult } from '../hooks/useMovieSearch'
import { PosterImage } from './PosterImage'

type MovieCardProps = {
  movie: MovieResult
}

export function MovieCard({ movie }: MovieCardProps) {
  return (
    <article className="group grid gap-3 border border-white/10 bg-white/[0.025] p-3 transition hover:border-white/20 hover:bg-white/[0.045] sm:grid-cols-[104px_1fr]">
      <div className="aspect-[2/3] overflow-hidden bg-zinc-950 sm:aspect-auto sm:h-40">
        <PosterImage
          className="h-full w-full object-cover opacity-90 transition duration-300 group-hover:scale-[1.025] group-hover:opacity-100"
          fallbackClassName="h-full w-full"
          src={movie.poster}
          alt={`${movie.title} poster`}
        />
      </div>

      <div className="flex min-w-0 flex-col justify-between gap-5">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
            {movie.year ? <span>{movie.year}</span> : null}
            {movie.rank ? (
              <span className="inline-flex items-center gap-1">
                <Star className="size-3 fill-red-500/80 text-red-500/80" aria-hidden="true" />
                {movie.rank}
              </span>
            ) : null}
          </div>
          <h2 className="mt-1.5 font-['Manrope'] text-xl font-black leading-tight text-white sm:text-2xl">
            {movie.title}
          </h2>
          {movie.actors ? (
            <p className="mt-2 flex gap-2 text-sm leading-5 text-zinc-400">
              <Users className="mt-0.5 size-4 shrink-0 text-zinc-500" aria-hidden="true" />
              <span>{movie.actors}</span>
            </p>
          ) : null}
          <p className="mt-3 line-clamp-3 text-sm leading-6 text-zinc-300">
            {movie.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {movie.imdbUrl ? (
            <a
              className="inline-flex cursor-pointer items-center gap-2 border border-white/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:border-red-500/60 hover:bg-red-600/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              href={movie.imdbUrl}
              target="_blank"
              rel="noreferrer"
            >
              IMDb
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          ) : null}
          {movie.descriptionUrl ? (
            <a
              className="inline-flex cursor-pointer items-center gap-2 border border-white/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-300 transition hover:border-white/30 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              href={movie.descriptionUrl}
              target="_blank"
              rel="noreferrer"
            >
              Summary
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  )
}
