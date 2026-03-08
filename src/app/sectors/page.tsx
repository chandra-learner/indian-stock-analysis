'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ALL_STOCKS, SECTORS, SECTOR_PE } from '@/lib/data/fallback'
import { formatMarketCap, formatPercent } from '@/lib/utils'
import { TrendingUp, TrendingDown } from 'lucide-react'

export default function SectorsPage() {
  const [selected, setSelected] = useState('IT')
  const stocks = ALL_STOCKS.filter(s => s.sector === selected)
    .sort((a, b) => b.oneYearReturn - a.oneYearReturn)
  const sectorPE = SECTOR_PE[selected] ?? 0

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Sector Analysis</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Explore top performers across each sector</p>
      </div>

      {/* Sector tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {SECTORS.map(s => (
          <button key={s} onClick={() => setSelected(s)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              selected === s
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-indigo-300 dark:hover:border-indigo-700'
            }`}
          >{s}</button>
        ))}
      </div>

      {/* Sector header */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Sector', value: selected },
          { label: 'Sector P/E', value: `${sectorPE}x` },
          { label: 'Stocks Listed', value: stocks.length },
          { label: 'Best Performer (1Y)', value: stocks[0]?.symbol ?? '—' },
        ].map(m => (
          <div key={m.label} className="card-padded">
            <p className="label mb-1">{m.label}</p>
            <p className="text-base font-bold text-gray-900 dark:text-gray-100">{m.value}</p>
          </div>
        ))}
      </div>

      {/* Stocks table */}
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[800px]">
          <thead className="bg-gray-50 dark:bg-gray-800/50">
            <tr>
              {['Stock', 'Current Price', 'Price 1Y Ago', '1Y Return', 'P/E', 'Sector P/E', 'Market Cap', 'ROCE', 'D/E'].map(h => (
                <th key={h} className="table-th">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {stocks.map(s => {
              const pos = s.oneYearReturn >= 0
              return (
                <tr key={s.symbol} className="table-row">
                  <td className="table-td">
                    <Link href={`/stock/${s.symbol}`} className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">{s.symbol}</Link>
                    <div className="text-xs text-gray-500 dark:text-gray-500 truncate max-w-[160px]">{s.name}</div>
                  </td>
                  <td className="table-td font-semibold">₹{s.currentPrice.toLocaleString('en-IN')}</td>
                  <td className="table-td text-gray-500">₹{s.priceOneYearAgo.toLocaleString('en-IN')}</td>
                  <td className={`table-td font-semibold ${pos ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                    <span className="flex items-center gap-1">
                      {pos ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      {formatPercent(s.oneYearReturn)}
                    </span>
                  </td>
                  <td className="table-td">{s.peRatio}x</td>
                  <td className="table-td text-gray-500">{sectorPE}x</td>
                  <td className="table-td">{formatMarketCap(s.marketCap)}</td>
                  <td className={`table-td font-medium ${s.roce >= 20 ? 'text-emerald-600 dark:text-emerald-400' : ''}`}>{s.roce}%</td>
                  <td className={`table-td ${s.debtToEquity > 1 ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'}`}>{s.debtToEquity}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
        {stocks.length === 0 && (
          <p className="text-center text-sm text-gray-500 py-8">No stocks found for {selected}</p>
        )}
      </div>
    </div>
  )
}
