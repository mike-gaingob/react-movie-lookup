# Movie Lookup App

Movie Lookup App is a polished React movie discovery experience for finding films without digging through noisy search pages. It lets users search by title, review focused results, scan posters and release details, and open IMDb or Wikipedia when they want more context.

[View the live demo](https://mike-gaingob.github.io/react-movie-lookup/)

<img src="public/siteshowcase1.webp" alt="CINESTREAM landing page with the main search interface" width="100%">

## Overview

The app presents a cinematic search interface branded as **CINESTREAM**. It is built for quick movie lookup: type a title, submit the search, and get a clean set of results enriched with posters, release years, cast hints, readable summaries, and links to original sources.

It also includes a featured movie section that helps users start browsing from curated titles when they do not have a specific search in mind.

## Screenshot Tour

### Featured Discovery

After the main search area, the landing page moves into a curated carousel. It gives the app a browseable starting point and shows off featured titles with poster art and short mood labels.

<img src="public/siteshowcase2.webp" alt="Featured movie carousel section" width="100%">

### Search Results

Search results are presented as focused movie cards, with a right-side suggestion panel for quick follow-up searches.

<img src="public/siteshowcase3.webp" alt="Search results for Blade Runner 2049" width="100%">

## Features

- Search movies by title from a fast client-side interface.
- Display up to 12 focused movie results.
- Show posters, release years, IMDb rank values, actors, and alternate title data when available.
- Enrich results with readable Wikipedia summaries.
- Link directly to IMDb and Wikipedia source pages.
- Browse curated featured movies from the landing page.
- Cancel stale requests when users search again quickly.
- Provide graceful fallback descriptions when a verified summary is unavailable.

## Tech Stack

| Area | Technology |
| --- | --- |
| UI | React 19 |
| Language | TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS 4 |
| Icons | Lucide React |
| Quality | ESLint |
| Deployment | GitHub Pages |

## APIs Used

The application uses public APIs directly from the browser. No API key is required for the current implementation.

### IMDb Search API

Endpoint:

```text
https://imdb.iamidiotareyoutoo.com/search
```

Used for:

- Movie title search.
- IMDb IDs and IMDb links.
- Poster images.
- Release years.
- Rank values.
- Actor and alternate-title metadata.
- Featured movie poster hydration.

### Wikipedia REST API

Endpoint:

```text
https://en.wikipedia.org/api/rest_v1/page/summary
```

Used for:

- Short movie summaries.
- Wikipedia article links.
- Fallback thumbnails when an IMDb poster is unavailable.

## How to Use the Application

1. Open the [live demo](https://mike-gaingob.github.io/react-movie-lookup/) or run the app locally.
2. Enter a movie title in the search field.
3. Submit the search to open the results view.
4. Review the matching movie cards.
5. Use the IMDb and Summary links to continue reading from the source pages.
6. Return to the landing page to explore featured searches.

## Getting Started

### Prerequisites

- Node.js
- npm

### Install Dependencies

```bash
npm install
```

### Run Locally

```bash
npm run dev
```

Vite will print the local development URL in your terminal.

### Build for Production

```bash
npm run build
```

### Preview the Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Project Structure

```text
src/
  components/        Reusable UI components and page-level views
  data/              Featured movie data
  hooks/             Movie search and featured poster loading logic
  App.tsx            Client-side route selection
  main.tsx           React application entry point
  index.css          Global Tailwind styles
```

## Implementation Notes

- Search logic lives in `src/hooks/useMovieSearch.ts`.
- Featured poster loading lives in `src/hooks/useFeaturedMovies.ts`.
- Search requests use `AbortController` so stale requests do not update the UI after a newer search begins.
- Results are limited to 12 matches to keep the interface readable.
- Wikipedia enrichment first tries a film-specific page title, then falls back to the plain movie title.
