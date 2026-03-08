import Link from 'next/link'
import { ALL_STOCKS } from '@/lib/data/fallback'
import { formatMarketCap, formatPercent, colorClass } from '@/lib/utils'
import { TrendingUp, TrendingDown, Search, BarChart2, Zap, Filter } from 'lucide-react'

function ReturnBadge({ v }: { v: number }) {
  const pos = v >= 0
  return (
    <span className={`inline-flex items-center gap-0.5 text-xs font-semibold ${pos ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
      {pos ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
      {formatPercent(v)}
    </span>
  )
}

export default function HomePage() {
  const topGainers = [...ALL_STOCKS].sort((a, b) => b.oneYearReturn - a.oneYearReturn).slice(0, 5)
  const topLosers = [...ALL_STOCKS].sort((a, b) => a.oneYearReturn - b.oneYearReturn).slice(0, 5)
  const byMcap = [...ALL_STOCKS].sort((a, b) => b.marketCap - a.marketCap).slice(0, 10)

  const features = [
    { icon: <BarChart2 className="w-5 h-5" />, title: 'Deep Fundamental Analysis', desc: '10-section institutional-grade report for every stock: financials, valuation, risks, growth drivers & more.' },
    { icon: <Zap className="w-5 h-5" />, title: 'Multibagger Finder', desc: 'Algorithm screens for stocks with ROCE>20%, low debt, high promoter holding, and strong revenue CAGR.' },
    { icon: <Filter className="w-5 h-5" />, title: 'Advanced Screener', desc: 'Write queries like Screener.in: ROCE > 20 AND Market Cap > 10000 AND Debt to Equity < 0.5' },
    { icon: <Search className="w-5 h-5" />, title: 'Sector Analysis', desc: 'Compare top performers within each sector — IT, Banking, Pharma, FMCG, Auto, Energy and more.' },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
      {/* Hero */}
      <section className="text-center py-12">
        <div className="inline-flex items-center gap-2 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
          <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse" />
          Live NSE/BSE Data
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-gray-100 tracking-tight mb-4">
          Institutional-Grade<br />
          <span className="text-indigo-600 dark:text-indigo-400">Indian Stock Analysis</span>
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8">
          Research 200+ NSE/BSE stocks with deep fundamentals, AI-generated insights, multibagger screening, and professional valuation models — all in one platform.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/screener" className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg transition-colors shadow-md shadow-indigo-500/20">
            <Filter className="w-4 h-4" /> Open Screener
          </Link>
          <Link href="/multibagger" className="inline-flex items-center gap-2 px-6 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200 text-sm font-semibold rounded-lg hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors">
            <Zap className="w-4 h-4" /> Find Multibaggers
          </Link>
        </div>
      </section>

      {/* Feature cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map(f => (
          <div key={f.title} className="card-padded">
            <div className="w-9 h-9 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 rounded-lg flex items-center justify-center mb-3">{f.icon}</div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-1">{f.title}</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Top gainers + losers */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-800 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-500" />
            <h2 className="font-semibold text-gray-900 dark:text-gray-100">Top 1Y Gainers</h2>
          </div>
          <table className="w-full">
            <tbody>
              {topGainers.map(s => (
                <tr key={s.symbol} className="table-row">
                  <td className="table-td">
                    <Link href={`/stock/${s.symbol}`} className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">{s.symbol}</Link>
                    <div className="text-xs text-gray-500 truncate max-w-[120px]">{s.name}</div>
                  </td>
                  <td className="table-td text-right font-medium">₹{s.currentPrice.toLocaleString('en-IN')}</td>
                  <td className="table-td text-right"><ReturnBadge v={s.oneYearReturn} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="card overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-800 flex items-center gap-2">
            <TrendingDown className="w-4 h-4 text-rose-500" />
            <h2 className="font-semibold text-gray-900 dark:text-gray-100">1Y Underperformers</h2>
          </div>
          <table className="w-full">
            <tbody>
              {topLosers.map(s => (
                <tr key={s.symbol} className="table-row">
                  <td className="table-td">
                    <Link href={`/stock/${s.symbol}`} className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">{s.symbol}</Link>
                    <div className="text-xs text-gray-500 truncate max-w-[120px]">{s.name}</div>
                  </td>
                  <td className="table-td text-right font-medium">₹{s.currentPrice.toLocaleString('en-IN')}</td>
                  <td className="table-td text-right"><ReturnBadge v={s.oneYearReturn} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Market table */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">Market Overview — Top Stocks by Market Cap</h2>
          <Link href="/market" className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline">View all →</Link>
        </div>
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead className="bg-gray-50 dark:bg-gray-800/50">
              <tr>
                {['Stock', 'Price', '1Y Return', 'Market Cap', 'P/E', 'Sector P/E', 'ROCE', 'Rev Growth'].map(h => (
                  <th key={h} className="table-th">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {byMcap.map(s => (
                <tr key={s.symbol} className="table-row">
                  <td className="table-td">
                    <Link href={`/stock/${s.symbol}`} className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">{s.symbol}</Link>
                    <div className="text-xs text-gray-500 truncate max-w-[130px]">{s.name}</div>
                  </td>
                  <td className="table-td font-medium">₹{s.currentPrice.toLocaleString('en-IN')}</td>
                  <td className="table-td"><ReturnBadge v={s.oneYearReturn} /></td>
                  <td className="table-td">{formatMarketCap(s.marketCap)}</td>
                  <td className="table-td">{s.peRatio}x</td>
                  <td className="table-td text-gray-500 dark:text-gray-400">{s.sectorPE}x</td>
                  <td className={`table-td font-medium ${s.roce >= 15 ? 'text-emerald-600 dark:text-emerald-400' : ''}`}>{s.roce}%</td>
                  <td className={`table-td ${s.revenueGrowthYoY >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                    {s.revenueGrowthYoY >= 0 ? '+' : ''}{s.revenueGrowthYoY}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
