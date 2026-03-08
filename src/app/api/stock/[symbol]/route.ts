import { NextResponse } from 'next/server'
import { getFullStock, getStockSummary, ALL_STOCKS } from '@/lib/data/fallback'

const PYTHON_URL = process.env.PYTHON_URL ?? 'http://localhost:8000'

export async function GET(_req: Request, { params }: { params: { symbol: string } }) {
  const symbol = params.symbol.toUpperCase()

  // 1. Try Python microservice for live data
  let liveData: Partial<ReturnType<typeof getFullStock>> = {}
  try {
    const res = await fetch(`${PYTHON_URL}/stock/${symbol}`, { signal: AbortSignal.timeout(5000) })
    if (res.ok) liveData = await res.json()
  } catch {
    // Python service unavailable — use fallback only
  }

  // 2. Get enriched sample data (analysis text, competitors, DCF, etc.)
  const sample = getFullStock(symbol)
  const summary = getStockSummary(symbol)

  if (!sample && !summary && !liveData?.name) {
    return NextResponse.json({ error: `Stock ${symbol} not found` }, { status: 404 })
  }

  // 3. Merge: live data takes priority for prices/financials; sample for analysis sections
  const merged = {
    ...(sample ?? {}),
    ...(liveData?.name ? liveData : {}),
    // Keep rich analysis from sample data
    description: liveData?.description || sample?.description || '',
    competitors: sample?.competitors ?? [],
    risks: sample?.risks ?? liveData?.risks ?? { regulatory: '', debt: '', competitive: '', management: '' },
    growthDrivers: sample?.growthDrivers ?? [],
    longTermOutlook: sample?.longTermOutlook ?? '',
    replacementStocks: sample?.replacementStocks ?? [],
    valuation: sample?.valuation ?? liveData?.valuation ?? { pe: 0, sectorPE: 0, evEbitda: 0, peg: 0, dcfValue: 0, fairValueLow: 0, fairValueHigh: 0 },
    sectorPE: sample?.sectorPE ?? summary?.sectorPE ?? 0,
    promoterHolding: sample?.promoterHolding ?? summary?.promoterHolding ?? 0,
    // If no live financials, use sample
    financials: (liveData?.financials?.revenue?.length ?? 0) > 0
      ? liveData.financials
      : sample?.financials,
  }

  return NextResponse.json(merged)
}
