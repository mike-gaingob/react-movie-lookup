import { Clapperboard, Compass } from 'lucide-react'
import { navigateHome } from '../hooks/useNavigation'

type AppHeaderProps = {
  compact?: boolean
}

export function AppHeader({ compact = false }: AppHeaderProps) {
  function handleExplore() {
    const discoverSection = document.getElementById('discover')

    if (discoverSection) {
      discoverSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }

    window.history.pushState({}, '', '/#discover')
    window.dispatchEvent(new Event('app:navigation'))
  }

  return (
    <header className="fixed left-0 right-0 top-0 z-30 border-b border-white/[0.08] bg-[#080809]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          className="group flex cursor-pointer items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
          onClick={navigateHome}
          aria-label="Go to CineStream home"
        >
          <span className="grid size-8 place-items-center border border-white/10 bg-white/[0.035] text-red-500 transition group-hover:border-red-500/50 group-hover:bg-red-600/10">
            <Clapperboard className="size-4" aria-hidden="true" />
          </span>
          <span className="font-['Manrope'] text-sm font-black uppercase tracking-[0.16em] text-zinc-100">
            CineStream
          </span>
        </button>

        <button
          type="button"
          className="flex cursor-pointer items-center gap-2 border border-white/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-300 transition hover:border-white/25 hover:bg-white/[0.055] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 sm:px-4"
          onClick={handleExplore}
        >
          <Compass className="size-4" aria-hidden="true" />
          <span className={compact ? 'hidden sm:inline' : ''}>Explore</span>
        </button>
      </div>
    </header>
  )
}
