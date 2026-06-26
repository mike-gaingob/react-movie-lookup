export function navigateToSearch(query: string) {
  const cleanQuery = query.trim()

  if (!cleanQuery) {
    return
  }

  const targetUrl = `/results?query=${encodeURIComponent(cleanQuery)}`
  window.history.pushState({}, '', targetUrl)
  window.dispatchEvent(new Event('app:navigation'))
}

export function navigateHome() {
  window.history.pushState({}, '', '/')
  window.dispatchEvent(new Event('app:navigation'))
}
