'use client'

import type { FinancialHistory } from '@/types/stock'
import RevenueChart from '@/components/charts/RevenueChart'
import RatioChart from '@/components/charts/RatioChart'
import MarginChart from '@/components/charts/MarginChart'

export default function RevenueChartWrapper({ financials }: { financials: FinancialHistory }) {
  if (!financials?.years?.length) return null

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="card-padded md:col-span-2">
        <h3 className="section-title mb-4">Revenue & Net Profit (₹ Cr)</h3>
        <RevenueChart years={financials.years} revenue={financials.revenue} netProfit={financials.netProfit} />
      </div>
      <div className="card-padded">
        <h3 className="section-title mb-4">EBITDA Margin Trend</h3>
        <MarginChart years={financials.years} ebitdaMargin={financials.ebitdaMargin} />
      </div>
      {financials.roe.length > 0 && (
        <div className="card-padded md:col-span-3">
          <h3 className="section-title mb-4">ROE & ROCE Trend (%)</h3>
          <RatioChart years={financials.years} roe={financials.roe} roce={financials.roce} />
        </div>
      )}
    </div>
  )
}
