import { NextRequest, NextResponse } from 'next/server'
import { ALL_STOCKS } from '@/lib/data/fallback'
import type { StockSummary } from '@/types/stock'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const sector = searchParams.get('sector') ?? 'all'
  const sort = (searchParams.get('sort') ?? 'marketCap') as keyof StockSummary
  const order = searchParams.get('order') ?? 'desc'
  const page = parseInt(searchParams.get('page') ?? '1')
  const limit = Math.min(parseInt(searchParams.get('limit') ?? '50'), 100)

  let stocks = sector === 'all'
    ? ALL_STOCKS
    : ALL_STOCKS.filter(s => s.sector.toLowerCase() === sector.toLowerCase())

  // Sort
  const mul = order === 'asc' ? 1 : -1
  stocks = [...stocks].sort((a, b) => {
    const av = a[sort] as number ?? 0
    const bv = b[sort] as number ?? 0
    return mul * (av - bv)
  })

  const total = stocks.length
  const totalPages = Math.ceil(total / limit)
  const start = (page - 1) * limit
  const paged = stocks.slice(start, start + limit)

  return NextResponse.json({ stocks: paged, total, page, totalPages, limit })
}
