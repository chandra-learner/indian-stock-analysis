'use client'

import { useState } from 'react'
import Link from 'next/link'
import { screenStocks } from '@/lib/data/fallback'
import { parseScreenerQuery, formatMarketCap, formatPercent } from '@/lib/utils'
import { Filter, TrendingUp, TrendingDown } from 'lucide-react'

const PRESETS = [
  { label: 'Quality Stocks', query: 'ROCE > 20 AND Debt to Equity < 0.5' },
  { label: 'High Growth', query: 'Revenue Growth > 15 AND ROCE > 15' },
  { label: 'Low Debt', query: 'Debt to Equity < 0.3 AND ROE > 15' },
  { label: 'Multibagger Criteria', query: 'ROCE > 20 AND Debt to Equity < 0.5 AND Promoter Holding > 50 AND Revenue CAGR > 15' },
  { label: 'Value Picks', query: 'PE < 15 AND ROE > 12' },
]

const EXAMPLES = [
  'Market Cap > 50000',
  'ROCE > 20',
  'Debt to Equity < 0.5',
  'Revenue Growth > 15 AND ROCE > 20',
  'PE < 20 AND ROE > 15',
]

export default function ScreenerPage() {
  const [query, setQuery] = useState('')
  const [submitted, setSubmitted] = useState('')
  const [results, setResults] = useState(screenStocks([]))

  const run = (q: string) => {
    setSubmitted(q)
    const conditions = parseScreenerQuery(q)
    setResults(screenStocks(conditions))
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6 flex items-center gap-3">
        <Filter className="w-6 h-6 text-indigo-500" />
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Stock Screener</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Write queries like Screener.in — filter by ROCE, PE, D/E, Market Cap and more</p>
        </div>
      </div>

      {/* Query input */}
      <div className="card-padded mb-4">
        <label className="label mb-2 block">Query</label>
        <div className="flex gap-2">
          <input
            type="text" value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') run(query) }}
            placeholder="e.g. ROCE > 20 AND Market Cap > 10000 AND Debt to Equity < 0.5"
            className="flex-1 text-sm px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-800 border border-transparent focus:border-indigo-400 focus:outline-none font-mono"
          />
          <button onClick={() => run(query)}
            className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg transition-colors">
            Screen
          </button>
        </div>

        {/* Presets */}
        <div className="flex flex-wrap gap-2 mt-3">
          {PRESETS.map(p => (
            <button key={p.label} onClick={() => { setQuery(p.query); run(p.query) }}
              className="text-xs px-3 py-1.5 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 rounded-full hover:bg-indigo-100 dark:hover:bg-indigo-950/70 transition-colors font-medium">
              {p.label}
            </button>
          ))}
        </div>

        {/* Examples */}
        <details className="mt-3">
          <summary className="text-xs text-gray-500 dark:text-gray-400 cursor-pointer hover:text-indigo-600">
            View query examples
          </summary>
          <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-1">
            {EXAMPLES.map(e => (
              <button key={e} onClick={() => { setQuery(e); run(e) }}
                className="text-left text-xs text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 font-mono px-3 py-1.5 bg-gray-50 dark:bg-gray-800 rounded">
                {e}
              </button>
            ))}
          </div>
        </details>
      </div>

      {/* Supported fields */}
      <div className="card-padded mb-6 text-xs text-gray-500 dark:text-gray-400">
        <span className="font-semibold text-gray-700 dark:text-gray-300 mr-2">Supported fields:</span>
        Market Cap · ROCE · ROE · PE · Debt to Equity · Revenue Growth · Revenue CAGR · Promoter Holding · Price
        <span className="ml-2 font-semibold text-gray-700 dark:text-gray-300">Operators:</span> &gt; · &lt; · &gt;= · &lt;= · =
        <span className="ml-2 font-semibold text-gray-700 dark:text-gray-300">Logic:</span> AND
      </div>

      {/* Results */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-semibold text-gray-900 dark:text-gray-100">
          Results <span className="text-sm font-normal text-gray-500 dark:text-gray-400">— {results.length} stocks</span>
        </h2>
        {submitted && (
          <code className="text-xs bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded text-gray-600 dark:text-gray-400">{submitted}</code>
        )}
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full min-w-[900px]">
          <thead className="bg-gray-50 dark:bg-gray-800/50">
            <tr>
              {['Stock', 'Sector', 'Price', '1Y Return', 'Market Cap', 'P/E', 'ROCE', 'ROE', 'D/E', 'Rev Growth'].map(h => (
                <th key={h} className="table-th">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {results.map(s => {
              const pos = s.oneYearReturn >= 0
              return (
                <tr key={s.symbol} className="table-row">
                  <td className="table-td">
                    <Link href={`/stock/${s.symbol}`} className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">{s.symbol}</Link>
                    <div className="text-xs text-gray-500 truncate max-w-[130px]">{s.name}</div>
                  </td>
                  <td className="table-td"><span className="text-xs bg-violet-50 dark:bg-violet-950/40 text-violet-700 dark:text-violet-400 px-2 py-0.5 rounded-full">{s.sector}</span></td>
                  <td className="table-td font-medium">₹{s.currentPrice.toLocaleString('en-IN')}</td>
                  <td className={`table-td font-semibold ${pos ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                    <span className="flex items-center gap-1">{pos ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}{formatPercent(s.oneYearReturn)}</span>
                  </td>
                  <td className="table-td">{formatMarketCap(s.marketCap)}</td>
                  <td className="table-td">{s.peRatio}x</td>
                  <td className={`table-td font-medium ${s.roce >= 20 ? 'text-emerald-600 dark:text-emerald-400' : ''}`}>{s.roce}%</td>
                  <td className={`table-td font-medium ${s.roe >= 15 ? 'text-emerald-600 dark:text-emerald-400' : ''}`}>{s.roe}%</td>
                  <td className={`table-td ${s.debtToEquity <= 0.5 ? 'text-emerald-600 dark:text-emerald-400' : s.debtToEquity > 1 ? 'text-rose-600 dark:text-rose-400' : ''}`}>{s.debtToEquity}</td>
                  <td className={`table-td font-medium ${s.revenueGrowthYoY >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                    {s.revenueGrowthYoY >= 0 ? '+' : ''}{s.revenueGrowthYoY}%
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
        {results.length === 0 && (
          <p className="text-center text-sm text-gray-500 py-8">No stocks match your query. Try relaxing the filters.</p>
        )}
      </div>
    </div>
  )
}
