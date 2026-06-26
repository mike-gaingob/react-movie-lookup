import { navigateToSearch } from '../hooks/useNavigation'

type SuggestionChipsProps = {
  suggestions: string[]
}

export function SuggestionChips({ suggestions }: SuggestionChipsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {suggestions.map((item) => (
        <button
          key={item}
          type="button"
          className="cursor-pointer border border-white/10 bg-white/[0.025] px-3 py-2 text-xs font-medium text-zinc-400 transition hover:border-white/25 hover:bg-white/[0.055] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
          onClick={() => navigateToSearch(item)}
        >
          {item}
        </button>
      ))}
    </div>
  )
}
