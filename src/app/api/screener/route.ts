import { NextResponse } from 'next/server'
import { screenStocks } from '@/lib/data/fallback'
import { parseScreenerQuery } from '@/lib/utils'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const q = searchParams.get('q') ?? ''

  const conditions = parseScreenerQuery(q)
  const results = screenStocks(conditions)

  return NextResponse.json({ results, count: results.length, query: q, conditions })
}
