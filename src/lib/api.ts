/**
 * API client — calls Next.js API routes which proxy to the Python microservice,
 * falling back to sample data if the microservice is unavailable.
 */

const BASE = ''

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`, { next: { revalidate: 60 } })
  if (!res.ok) throw new Error(`API error ${res.status}`)
  return res.json()
}

export const api = {
  getStock: (symbol: string) => get(`/api/stock/${symbol}`),
  getMarket: () => get('/api/market'),
  getSectors: (sector?: string) => get(`/api/sectors${sector ? `?sector=${sector}` : ''}`),
  getMultibagger: (params?: Record<string, number>) => {
    const q = params ? '?' + new URLSearchParams(Object.entries(params).map(([k, v]) => [k, String(v)])).toString() : ''
    return get(`/api/multibagger${q}`)
  },
  screener: (query: string) => get(`/api/screener?q=${encodeURIComponent(query)}`),
  searchStocks: (q: string) => get(`/api/search?q=${encodeURIComponent(q)}`),
}
