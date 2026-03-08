import { NextResponse } from 'next/server'
import { ALL_STOCKS, SECTORS, SECTOR_PE } from '@/lib/data/fallback'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const sector = searchParams.get('sector')

  if (sector) {
    const stocks = ALL_STOCKS.filter(s => s.sector.toLowerCase() === sector.toLowerCase())
    return NextResponse.json({ sector, stocks, sectorPE: SECTOR_PE[sector] ?? 0 })
  }

  // Return summary for all sectors
  const summary = SECTORS.map(s => ({
    sector: s,
    sectorPE: SECTOR_PE[s] ?? 0,
    count: ALL_STOCKS.filter(st => st.sector === s).length,
    topStock: ALL_STOCKS
      .filter(st => st.sector === s)
      .sort((a, b) => b.oneYearReturn - a.oneYearReturn)[0]?.symbol ?? '',
  }))

  return NextResponse.json(summary)
}
