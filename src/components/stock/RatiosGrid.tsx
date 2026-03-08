import type { Ratios, BalanceSheet } from '@/types/stock'
import { formatMarketCap, formatNumber, colorClass } from '@/lib/utils'

function RatioRow({ label, value, unit = '', invert = false, highlight }: {
  label: string; value: number; unit?: string; invert?: boolean; highlight?: boolean
}) {
  return (
    <div className={`flex items-center justify-between py-2.5 border-b border-gray-100 dark:border-gray-800 last:border-0 ${highlight ? 'bg-indigo-50/30 dark:bg-indigo-950/20 -mx-4 px-4' : ''}`}>
      <span className="text-sm text-gray-600 dark:text-gray-400">{label}</span>
      <span className={`text-sm font-semibold ${colorClass(value, invert)}`}>{formatNumber(value)}{unit}</span>
    </div>
  )
}

export default function RatiosGrid({ ratios, balanceSheet }: { ratios: Ratios; balanceSheet: BalanceSheet }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Profitability */}
      <div className="card-padded">
        <h3 className="section-title mb-3">Profitability Ratios</h3>
        <RatioRow label="Return on Equity (ROE)" value={ratios.roe} unit="%" highlight />
        <RatioRow label="Return on Capital Employed (ROCE)" value={ratios.roce} unit="%" highlight />
        <RatioRow label="Operating Margin" value={ratios.operatingMargin} unit="%" />
        <RatioRow label="Net Profit Margin" value={ratios.netProfitMargin} unit="%" />
        <RatioRow label="EV / EBITDA" value={ratios.evEbitda} unit="x" />
        <RatioRow label="Price to Book (P/B)" value={ratios.pbRatio} unit="x" />
      </div>

      {/* Safety & Leverage */}
      <div className="card-padded">
        <h3 className="section-title mb-3">Leverage & Safety</h3>
        <RatioRow label="Debt / Equity" value={ratios.debtToEquity} unit="x" invert />
        <RatioRow label="Interest Coverage" value={ratios.interestCoverage} unit="x" highlight />
        <RatioRow label="Current Ratio" value={ratios.currentRatio} unit="x" />
        <RatioRow label="PEG Ratio" value={ratios.peg} unit="x" />
        <RatioRow label="Total Debt" value={balanceSheet.totalDebt} unit=" Cr" invert />
        <RatioRow label="Cash & Equivalents" value={balanceSheet.cashEquivalents} unit=" Cr" highlight />
      </div>

      {/* Balance Sheet */}
      <div className="card-padded md:col-span-2">
        <h3 className="section-title mb-3">Balance Sheet Highlights</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Total Assets', value: formatMarketCap(balanceSheet.totalAssets) },
            { label: 'Total Equity', value: formatMarketCap(balanceSheet.totalEquity) },
            { label: 'Operating Cash Flow', value: formatMarketCap(balanceSheet.operatingCashFlow) },
            { label: 'Free Cash Flow', value: formatMarketCap(balanceSheet.freeCashFlow) },
          ].map(m => (
            <div key={m.label} className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-3">
              <p className="label mb-1">{m.label}</p>
              <p className="text-base font-bold text-gray-900 dark:text-gray-100">{m.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
