import { NextResponse } from 'next/server'
import { getMultibaggerCandidates } from '@/lib/data/fallback'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)

  const filters = {
    minROCE: Number(searchParams.get('minROCE') ?? 20),
    maxDtoE: Number(searchParams.get('maxDtoE') ?? 0.5),
    minPromoter: Number(searchParams.get('minPromoter') ?? 50),
    maxMCap: Number(searchParams.get('maxMCap') ?? 50000),
    minRevenueCAGR: Number(searchParams.get('minRevenueCAGR') ?? 15),
    sector: searchParams.get('sector'),
  }

  let candidates = getMultibaggerCandidates(filters)

  if (filters.sector) {
    candidates = candidates.filter(s => s.sector.toLowerCase() === filters.sector!.toLowerCase())
  }

  return NextResponse.json({ candidates, filters })
}
