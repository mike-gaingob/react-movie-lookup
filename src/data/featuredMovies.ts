export type FeaturedMovie = {
  title: string
  year: string
  query: string
  label: string
  description: string
  poster?: string
}

export const featuredMovies: FeaturedMovie[] = [
  {
    title: 'Dune: Part Two',
    year: '2024',
    query: 'Dune Part Two',
    label: 'Epic sci-fi',
    description: 'Scale, prophecy, desert politics, and a genuinely cinematic sense of danger.',
  },
  {
    title: 'Oppenheimer',
    year: '2023',
    query: 'Oppenheimer',
    label: 'Prestige drama',
    description: 'A tense historical portrait built around ambition, consequence, and silence.',
  },
  {
    title: 'The Batman',
    year: '2022',
    query: 'The Batman',
    label: 'Noir thriller',
    description: 'Rain-soaked detective work with a slower pulse and a sharper edge.',
  },
  {
    title: 'Interstellar',
    year: '2014',
    query: 'Interstellar',
    label: 'Cosmic emotion',
    description: 'A sweeping space story where the biggest spectacle is still human connection.',
  },
  {
    title: 'Parasite',
    year: '2019',
    query: 'Parasite',
    label: 'Social suspense',
    description: 'Elegant, controlled, funny, and deeply uneasy from the first move.',
  },
]

export const suggestedSearches = [
  'Blade Runner 2049',
  'Arrival',
  'No Country for Old Men',
  'Heat',
  'The Social Network',
  'Mad Max Fury Road',
]
