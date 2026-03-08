'use client'

import { useState } from 'react'
import Link from 'next/link'
import { getMultibaggerCandidates, SECTORS } from '@/lib/data/fallback'
import { formatMarketCap, formatPercent } from '@/lib/utils'
import { Zap, TrendingUp } from 'lucide-react'

interface Filters {
  minROCE: number; maxDtoE: number; minPromoter: number
  maxMCap: number; minRevenueCAGR: number; sector: string
}

const DEFAULTS: Filters = { minROCE: 20, maxDtoE: 0.5, minPromoter: 50, maxMCap: 50000, minRevenueCAGR: 15, sector: '' }

export default function MultibaggerPage() {
  const [filters, setFilters] = useState<Filters>(DEFAULTS)
  const up = (k: keyof Filters, v: string | number) => setFilters(f => ({ ...f, [k]: v }))

  const candidates = getMultibaggerCandidates(filters)
    .filter(s => !filters.sector || s.sector === filters.sector)

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6 flex items-center gap-3">
        <Zap className="w-6 h-6 text-amber-500" />
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Multibagger Finder</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Algorithm-screened stocks with high growth & quality metrics</p>
        </div>
      </div>

      {/* Filter panel */}
      <div className="card-padded mb-6">
        <h2 className="section-title mb-4">Screening Filters</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {([
            { key: 'minROCE', label: 'Min ROCE (%)', min: 0, max: 50 },
            { key: 'maxDtoE', label: 'Max D/E', min: 0, max: 5, step: 0.1 },
            { key: 'minPromoter', label: 'Min Promoter (%)', min: 0, max: 100 },
            { key: 'maxMCap', label: 'Max MCap (Cr)', min: 1000, max: 500000, step: 1000 },
            { key: 'minRevenueCAGR', label: 'Min Rev CAGR 5Y (%)', min: 0, max: 50 },
          ] as const).map(f => (
            <div key={f.key}>
              <label className="label mb-1 block">{f.label}</label>
              <input type="number" value={filters[f.key as keyof Filters]}
                onChange={e => up(f.key as keyof Filters, Number(e.target.value))}
                step={'step' in f ? f.step : 1}
                className="w-full text-sm px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 border border-transparent focus:border-indigo-400 focus:outline-none"
              />
            </div>
          ))}
          <div>
            <label className="label mb-1 block">Sector</label>
            <select value={filters.sector} onChange={e => up('sector', e.target.value)}
              className="w-full text-sm px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 border border-transparent focus:border-indigo-400 focus:outline-none">
              <option value="">All Sectors</option>
              {SECTORS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </div>
        <div className="flex items-center gap-3 mt-4">
          <button onClick={() => setFilters(DEFAULTS)}
            className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline">Reset to defaults</button>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            Found <strong className="text-gray-900 dark:text-gray-100">{candidates.length}</strong> candidates
          </span>
        </div>
      </div>

      {/* Results */}
      {candidates.length === 0 ? (
        <div className="card-padded text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">No stocks match current filters. Try relaxing the criteria.</p>
        </div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[900px]">
            <thead className="bg-gray-50 dark:bg-gray-800/50">
              <tr>
                {['Stock', 'Sector', 'Price', '1Y Return', 'Market Cap', 'P/E', 'ROCE', 'Rev CAGR 5Y', 'D/E', 'Promoter'].map(h => (
                  <th key={h} className="table-th">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {candidates.map(s => (
                <tr key={s.symbol} className="table-row">
                  <td className="table-td">
                    <Link href={`/stock/${s.symbol}`} className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1">
                      <Zap className="w-3 h-3 text-amber-500" /> {s.symbol}
                    </Link>
                    <div className="text-xs text-gray-500 truncate max-w-[140px]">{s.name}</div>
                  </td>
                  <td className="table-td"><span className="text-xs bg-violet-50 dark:bg-violet-950/40 text-violet-700 dark:text-violet-400 px-2 py-0.5 rounded-full">{s.sector}</span></td>
                  <td className="table-td font-semibold">₹{s.currentPrice.toLocaleString('en-IN')}</td>
                  <td className={`table-td font-semibold ${s.oneYearReturn >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                    <span className="flex items-center gap-1"><TrendingUp className="w-3 h-3" />{formatPercent(s.oneYearReturn)}</span>
                  </td>
                  <td className="table-td">{formatMarketCap(s.marketCap)}</td>
                  <td className="table-td">{s.peRatio}x</td>
                  <td className="table-td text-emerald-600 dark:text-emerald-400 font-semibold">{s.roce}%</td>
                  <td className="table-td text-emerald-600 dark:text-emerald-400 font-semibold">{s.revenueCAGR5Y}%</td>
                  <td className="table-td text-emerald-600 dark:text-emerald-400">{s.debtToEquity}</td>
                  <td className="table-td">{s.promoterHolding > 0 ? `${s.promoterHolding}%` : 'N/A'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
