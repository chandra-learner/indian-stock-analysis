import type { StockData } from '@/types/stock'
import Link from 'next/link'
import { Lightbulb, TrendingUp, Target, ArrowRight } from 'lucide-react'

export function GrowthDrivers({ drivers }: { drivers: string[] }) {
  if (!drivers.length) return null
  return (
    <div className="card-padded">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="w-4 h-4 text-indigo-500" />
        <h3 className="section-title">Growth Drivers</h3>
      </div>
      <ul className="space-y-2">
        {drivers.map((d, i) => (
          <li key={i} className="flex gap-2 text-sm text-gray-600 dark:text-gray-400">
            <span className="text-indigo-500 font-bold mt-0.5">→</span>
            <span>{d}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function LongTermOutlook({ text }: { text: string }) {
  if (!text) return null
  return (
    <div className="card-padded">
      <div className="flex items-center gap-2 mb-3">
        <Target className="w-4 h-4 text-indigo-500" />
        <h3 className="section-title">5–10 Year Long Term Outlook</h3>
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{text}</p>
    </div>
  )
}

export function ReplacementStocks({ stocks }: { stocks: StockData['replacementStocks'] }) {
  if (!stocks.length) return null
  return (
    <div className="card-padded">
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb className="w-4 h-4 text-amber-500" />
        <h3 className="section-title">Better Alternatives in Sector</h3>
      </div>
      <div className="space-y-3">
        {stocks.map(s => (
          <div key={s.symbol} className="flex items-start gap-3 p-3 bg-amber-50/50 dark:bg-amber-950/20 rounded-lg border border-amber-200/50 dark:border-amber-800/30">
            <Link href={`/stock/${s.symbol}`}
              className="font-bold text-sm text-indigo-600 dark:text-indigo-400 hover:underline shrink-0 mt-0.5 flex items-center gap-1">
              {s.symbol} <ArrowRight className="w-3 h-3" />
            </Link>
            <div>
              <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">{s.name}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{s.reason}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
