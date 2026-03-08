import type { Valuation } from '@/types/stock'
import { cn } from '@/lib/utils'

function ValRow({ label, val, cmp, cmpLabel }: { label: string; val: string; cmp?: string; cmpLabel?: string }) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-gray-100 dark:border-gray-800 last:border-0">
      <span className="text-sm text-gray-600 dark:text-gray-400">{label}</span>
      <div className="flex items-center gap-3">
        {cmp && <span className="text-xs text-gray-400 dark:text-gray-500">{cmpLabel}: {cmp}</span>}
        <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">{val}</span>
      </div>
    </div>
  )
}

export default function ValuationCard({ valuation, currentPrice }: { valuation: Valuation; currentPrice: number }) {
  const upside = valuation.dcfValue > 0 ? ((valuation.dcfValue - currentPrice) / currentPrice * 100) : 0
  const isUndervalued = upside > 0

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Ratios */}
      <div className="card-padded">
        <h3 className="section-title mb-3">Valuation Ratios</h3>
        <ValRow label="P/E Ratio" val={`${valuation.pe}x`} cmp={`${valuation.sectorPE}x`} cmpLabel="Sector" />
        <ValRow label="EV / EBITDA" val={`${valuation.evEbitda}x`} />
        <ValRow label="PEG Ratio" val={valuation.peg > 0 ? `${valuation.peg}x` : 'N/A'} />
      </div>

      {/* DCF */}
      <div className="card-padded">
        <h3 className="section-title mb-3">Intrinsic Value Estimate</h3>
        {valuation.dcfValue > 0 ? (
          <>
            <div className={cn('rounded-lg p-4 mb-3 text-center', isUndervalued ? 'bg-emerald-50 dark:bg-emerald-950/30' : 'bg-rose-50 dark:bg-rose-950/30')}>
              <p className="label mb-1">{isUndervalued ? '✅ Undervalued' : '⚠️ Overvalued'}</p>
              <p className={cn('text-2xl font-bold', isUndervalued ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400')}>
                {upside > 0 ? '+' : ''}{upside.toFixed(1)}% upside
              </p>
            </div>
            <ValRow label="DCF Fair Value" val={`₹${valuation.dcfValue.toLocaleString('en-IN')}`} />
            <ValRow label="Fair Value Range" val={`₹${valuation.fairValueLow.toLocaleString('en-IN')} – ₹${valuation.fairValueHigh.toLocaleString('en-IN')}`} />
            <ValRow label="Current Price" val={`₹${currentPrice.toLocaleString('en-IN')}`} />
          </>
        ) : (
          <p className="text-sm text-gray-500 dark:text-gray-400 py-4">DCF analysis available when financial data is loaded from live API.</p>
        )}
      </div>
    </div>
  )
}
