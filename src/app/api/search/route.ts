import { NextResponse } from 'next/server'
import { ALL_STOCKS } from '@/lib/data/fallback'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const q = (searchParams.get('q') ?? '').toLowerCase()
  if (!q || q.length < 1) return NextResponse.json([])

  // Try Python service first (has 500+ stocks)
  try {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 2000)
    const res = await fetch(`http://localhost:8000/search?q=${encodeURIComponent(q)}`, {
      signal: controller.signal,
    })
    clearTimeout(timeout)
    if (res.ok) {
      const data = await res.json()
      if (Array.isArray(data) && data.length > 0) {
        return NextResponse.json(data.slice(0, 10))
      }
    }
  } catch {
    // Fall through to local fallback
  }

  // Fallback: search 200+ static stocks
  const results = ALL_STOCKS.filter(
    s => s.symbol.toLowerCase().includes(q) || s.name.toLowerCase().includes(q)
  )
    .slice(0, 10)
    .map(s => ({ symbol: s.symbol, name: s.name, sector: s.sector }))

  return NextResponse.json(results)
}
