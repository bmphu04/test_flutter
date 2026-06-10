export function getFrontendLoginUrl(extraQuery?: Record<string, string>) {
  const baseUrl = (process.env.FRONTEND_URL || 'http://localhost:3000').replace(/\/$/, '')
  const params = new URLSearchParams(extraQuery)
  const query = params.toString()

  return query ? `${baseUrl}/?${query}` : `${baseUrl}/`
}
