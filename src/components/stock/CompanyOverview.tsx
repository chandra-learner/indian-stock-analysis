import type { StockData } from '@/types/stock'
import { formatMarketCap, formatPercent, colorClass } from '@/lib/utils'
import Badge from '@/components/ui/Badge'
import { TrendingUp, TrendingDown, Building2, IndianRupee } from 'lucide-react'

export default function CompanyOverview({ stock }: { stock: StockData }) {
  const ret = ((stock.currentPrice - stock.priceOneYearAgo) / stock.priceOneYearAgo) * 100
  const positive = ret >= 0

  return (
    <div className="card-padded animate-fade-in">
      {/* Header row */}
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stock.name}</h1>
            <Badge label={stock.exchange} variant="info" />
            <Badge label={stock.sector} variant="sector" />
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">{stock.symbol} · {stock.industry}</p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-gray-900 dark:text-gray-100">₹{stock.currentPrice.toLocaleString('en-IN')}</div>
          <div className={`flex items-center justify-end gap-1 text-sm font-semibold mt-0.5 ${colorClass(ret)}`}>
            {positive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
            {formatPercent(ret)} (1Y)
          </div>
        </div>
      </div>

      {/* Key metrics strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Market Cap', value: formatMarketCap(stock.marketCap) },
          { label: 'P/E Ratio', value: `${stock.peRatio}x` },
          { label: 'Sector P/E', value: `${stock.sectorPE}x` },
          { label: 'Promoter Holding', value: stock.promoterHolding > 0 ? `${stock.promoterHolding}%` : 'N/A' },
        ].map(m => (
          <div key={m.label} className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-3">
            <p className="label mb-1">{m.label}</p>
            <p className="text-base font-bold text-gray-900 dark:text-gray-100">{m.value}</p>
          </div>
        ))}
      </div>

      {/* Description */}
      <div>
        <h2 className="section-title mb-2">About the Company</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{stock.description}</p>
      </div>
    </div>
  )
}
