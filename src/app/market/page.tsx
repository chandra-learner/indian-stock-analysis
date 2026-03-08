'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { ALL_STOCKS, SECTORS } from '@/lib/data/fallback'
import { formatMarketCap, formatPercent } from '@/lib/utils'
import { TrendingUp, TrendingDown, RefreshCw, ChevronUp, ChevronDown, Search } from 'lucide-react'
import type { StockSummary } from '@/types/stock'

const PAGE_SIZE = 50
type SortKey = keyof Pick<StockSummary, 'marketCap' | 'oneYearReturn' | 'peRatio' | 'roce' | 'roe' | 'revenueGrowthYoY' | 'debtToEquity'>

function SortTh({ label, col, sort, onSort }: {
  label: string; col: SortKey
  sort: { key: SortKey; dir: 'asc' | 'desc' }
  onSort: (k: SortKey) => void
}) {
  const active = sort.key === col
  return (
    <th
      className="table-th cursor-pointer select-none hover:text-indigo-600 dark:hover:text-indigo-400"
      onClick={() => onSort(col)}
    >
      <span className="flex items-center gap-1">
        {label}
        {active
          ? sort.dir === 'desc' ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />
          : <span className="w-3 h-3 opacity-0" />}
      </span>
    </th>
  )
}

export default function MarketPage() {
  const [sector, setSector] = useState('all')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [sort, setSort] = useState<{ key: SortKey; dir: 'asc' | 'desc' }>({ key: 'marketCap', dir: 'desc' })
  const [stocks, setStocks] = useState<StockSummary[]>(ALL_STOCKS)
  const [liveStatus, setLiveStatus] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle')
  const [lastUpdated, setLastUpdated] = useState<string>('')

  // Filter + sort
  const filtered = stocks
    .filter(s => sector === 'all' || s.sector === sector)
    .filter(s => !search || s.symbol.toLowerCase().includes(search.toLowerCase()) || s.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      const mul = sort.dir === 'desc' ? -1 : 1
      return mul * ((a[sort.key] as number) - (b[sort.key] as number))
    })

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const pageStocks = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const handleSort = (key: SortKey) => {
    setSort(prev => ({ key, dir: prev.key === key && prev.dir === 'desc' ? 'asc' : 'desc' }))
    setPage(1)
  }

  const handleSector = (s: string) => { setSector(s); setPage(1) }
  const handleSearch = (v: string) => { setSearch(v); setPage(1) }

  // Fetch live prices from Python service for current page
  const refreshLivePrices = useCallback(async () => {
    setLiveStatus('loading')
    try {
      const pageSymbols = filtered.slice(0, Math.min(filtered.length, 100)).map(s => s.symbol)
      const res = await fetch('/api/market/live', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ symbols: pageSymbols }),
      })
      if (!res.ok) throw new Error('Service unavailable')
      const data = await res.json()
      if (data.prices && Array.isArray(data.prices)) {
        const priceMap: Record<string, { currentPrice: number; changePct: number; marketCap: number }> = {}
        data.prices.forEach((p: { symbol: string; currentPrice: number; changePct: number; marketCap: number }) => {
          if (p.currentPrice > 0) priceMap[p.symbol] = p
        })
        setStocks(prev => prev.map(s => {
          const live = priceMap[s.symbol]
          if (!live) return s
          const newPrice = live.currentPrice
          const oldPrice = s.priceOneYearAgo || s.currentPrice
          return {
            ...s,
            currentPrice: newPrice,
            oneYearReturn: oldPrice ? parseFloat(((newPrice - oldPrice) / oldPrice * 100).toFixed(1)) : s.oneYearReturn,
            marketCap: live.marketCap || s.marketCap,
          }
        }))
        setLiveStatus('ok')
        setLastUpdated(new Date().toLocaleTimeString('en-IN'))
      }
    } catch {
      setLiveStatus('error')
    }
  }, [filtered])

  // Auto-fetch on first load
  useEffect(() => {
    refreshLivePrices()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const gainers = filtered.filter(s => s.oneYearReturn > 0).length
  const avgReturn = filtered.length
    ? (filtered.reduce((a, s) => a + s.oneYearReturn, 0) / filtered.length).toFixed(1)
    : '0'

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Market Dashboard</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {filtered.length} stocks · Live prices via Yahoo Finance
          </p>
        </div>
        <div className="flex items-center gap-3">
          {lastUpdated && (
            <span className="text-xs text-gray-500 dark:text-gray-400">
              Updated {lastUpdated}
            </span>
          )}
          <button
            onClick={refreshLivePrices}
            disabled={liveStatus === 'loading'}
            className="flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${liveStatus === 'loading' ? 'animate-spin' : ''}`} />
            {liveStatus === 'loading' ? 'Loading...' : 'Refresh Live'}
          </button>
          {liveStatus === 'ok' && <span className="w-2 h-2 bg-emerald-500 rounded-full" title="Live data active" />}
          {liveStatus === 'error' && <span className="text-xs text-rose-500">Static data</span>}
        </div>
      </div>

      {/* Stats strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Stocks Listed', value: filtered.length },
          { label: `Avg 1Y Return${sector !== 'all' ? ` (${sector})` : ''}`, value: `${avgReturn}%` },
          { label: 'Gainers (1Y)', value: gainers },
          { label: 'Losers (1Y)', value: filtered.length - gainers },
        ].map(m => (
          <div key={m.label} className="card-padded text-center">
            <p className="label mb-1">{m.label}</p>
            <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{m.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        {/* Search */}
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search stocks..."
            value={search}
            onChange={e => handleSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Sector tabs — scrollable */}
        <div className="flex gap-2 overflow-x-auto pb-1 flex-1">
          {['all', ...SECTORS].map(s => (
            <button
              key={s}
              onClick={() => handleSector(s)}
              className={`whitespace-nowrap text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
                sector === s
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 hover:text-indigo-600 dark:hover:text-indigo-400'
              }`}
            >
              {s === 'all' ? 'All Sectors' : s}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-x-auto mb-4">
        <table className="w-full min-w-[1000px]">
          <thead className="bg-gray-50 dark:bg-gray-800/50">
            <tr>
              <th className="table-th w-8">#</th>
              <th className="table-th">Stock</th>
              <th className="table-th">Price</th>
              <SortTh label="1Y Return" col="oneYearReturn" sort={sort} onSort={handleSort} />
              <th className="table-th">Sector</th>
              <SortTh label="P/E" col="peRatio" sort={sort} onSort={handleSort} />
              <SortTh label="ROCE %" col="roce" sort={sort} onSort={handleSort} />
              <SortTh label="ROE %" col="roe" sort={sort} onSort={handleSort} />
              <SortTh label="D/E" col="debtToEquity" sort={sort} onSort={handleSort} />
              <SortTh label="Market Cap" col="marketCap" sort={sort} onSort={handleSort} />
              <SortTh label="Rev Growth" col="revenueGrowthYoY" sort={sort} onSort={handleSort} />
            </tr>
          </thead>
          <tbody>
            {pageStocks.map((s, idx) => {
              const pos = s.oneYearReturn >= 0
              const rank = (page - 1) * PAGE_SIZE + idx + 1
              return (
                <tr key={s.symbol} className="table-row">
                  <td className="table-td text-gray-400 dark:text-gray-600 text-xs">{rank}</td>
                  <td className="table-td">
                    <Link href={`/stock/${s.symbol}`} className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
                      {s.symbol}
                    </Link>
                    <div className="text-xs text-gray-500 truncate max-w-[150px]">{s.name}</div>
                  </td>
                  <td className="table-td font-semibold text-sm">
                    ₹{s.currentPrice.toLocaleString('en-IN')}
                  </td>
                  <td className={`table-td font-semibold ${pos ? 'positive' : 'negative'}`}>
                    <span className="flex items-center gap-1">
                      {pos ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      {formatPercent(s.oneYearReturn)}
                    </span>
                  </td>
                  <td className="table-td">
                    <span className="text-xs bg-violet-50 dark:bg-violet-950/40 text-violet-700 dark:text-violet-400 px-2 py-0.5 rounded-full font-medium">
                      {s.sector}
                    </span>
                  </td>
                  <td className="table-td text-sm">{s.peRatio > 0 ? `${s.peRatio}x` : '—'}</td>
                  <td className={`table-td text-sm font-medium ${s.roce >= 15 ? 'positive' : ''}`}>
                    {s.roce > 0 ? `${s.roce}%` : '—'}
                  </td>
                  <td className={`table-td text-sm font-medium ${s.roe >= 15 ? 'positive' : ''}`}>
                    {s.roe > 0 ? `${s.roe}%` : '—'}
                  </td>
                  <td className={`table-td text-sm ${s.debtToEquity > 1 ? 'negative' : s.debtToEquity === 0 ? 'positive' : ''}`}>
                    {s.debtToEquity}x
                  </td>
                  <td className="table-td text-sm">{formatMarketCap(s.marketCap)}</td>
                  <td className={`table-td text-sm font-medium ${s.revenueGrowthYoY >= 0 ? 'positive' : 'negative'}`}>
                    {s.revenueGrowthYoY >= 0 ? '+' : ''}{s.revenueGrowthYoY}%
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length} stocks
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-3 py-1.5 text-sm rounded-lg border border-gray-200 dark:border-gray-700 disabled:opacity-40 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              ← Prev
            </button>
            {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
              let p = i + 1
              if (totalPages > 7) {
                if (page <= 4) p = i + 1
                else if (page >= totalPages - 3) p = totalPages - 6 + i
                else p = page - 3 + i
              }
              return (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`px-3 py-1.5 text-sm rounded-lg border transition-colors ${
                    page === p
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                >
                  {p}
                </button>
              )
            })}
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-3 py-1.5 text-sm rounded-lg border border-gray-200 dark:border-gray-700 disabled:opacity-40 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              Next →
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
