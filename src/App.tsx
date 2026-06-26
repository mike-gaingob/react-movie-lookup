import { useEffect, useMemo, useState } from 'react'
import { LandingPage } from './components/LandingPage'
import { ResultsPage } from './components/ResultsPage'

type AppRoute = {
  path: string
  query: string
}

function getRoute(): AppRoute {
  const url = new URL(window.location.href)

  return {
    path: url.pathname,
    query: url.searchParams.get('query') ?? '',
  }
}

function App() {
  const [route, setRoute] = useState<AppRoute>(() => getRoute())

  useEffect(() => {
    const syncRoute = () => setRoute(getRoute())

    window.addEventListener('popstate', syncRoute)
    window.addEventListener('app:navigation', syncRoute)

    return () => {
      window.removeEventListener('popstate', syncRoute)
      window.removeEventListener('app:navigation', syncRoute)
    }
  }, [])

  const currentPage = useMemo(() => {
    if (route.path === '/results') {
      return <ResultsPage key={route.query} initialQuery={route.query} />
    }

    return <LandingPage />
  }, [route.path, route.query])

  return currentPage
}

export default App
