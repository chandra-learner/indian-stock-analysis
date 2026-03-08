import { notFound } from 'next/navigation'
import { getFullStock, getStockSummary } from '@/lib/data/fallback'
import type { StockData } from '@/types/stock'
import CompanyOverview from '@/components/stock/CompanyOverview'
import RatiosGrid from '@/components/stock/RatiosGrid'
import CompetitorTable from '@/components/stock/CompetitorTable'
import ValuationCard from '@/components/stock/ValuationCard'
import RiskAnalysis from '@/components/stock/RiskAnalysis'
import { GrowthDrivers, LongTermOutlook, ReplacementStocks } from '@/components/stock/AIInsights'
import RevenueChartWrapper from './_components/RevenueChartWrapper'

function Section({ title, id, children }: { title: string; id: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20">
      <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
        <span className="w-1 h-5 bg-indigo-500 rounded-full" />
        {title}
      </h2>
      {children}
    </section>
  )
}

export default function StockPage({ params }: { params: { symbol: string } }) {
  const symbol = params.symbol.toUpperCase()
  const stock: StockData | undefined = getFullStock(symbol)

  if (!stock) {
    const summary = getStockSummary(symbol)
    if (!summary) return notFound()

    // Render enriched summary page for stocks in extended list
    const pos = summary.oneYearReturn >= 0
    return (
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
        <div className="card-padded">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{summary.name}</h1>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{summary.symbol} · {summary.sector} · NSE</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">₹{summary.currentPrice.toLocaleString('en-IN')}</p>
              <p className={`text-sm font-semibold mt-1 ${pos ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                {pos ? '▲' : '▼'} {Math.abs(summary.oneYearReturn)}% (1Y)
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Market Cap', value: `₹${(summary.marketCap / 100000).toFixed(1)}L Cr` },
            { label: 'P/E Ratio', value: summary.peRatio > 0 ? `${summary.peRatio}x` : '—' },
            { label: 'ROCE', value: `${summary.roce}%` },
            { label: 'ROE', value: `${summary.roe}%` },
            { label: 'D/E Ratio', value: `${summary.debtToEquity}x` },
            { label: 'Rev Growth', value: `${summary.revenueGrowthYoY}%` },
            { label: 'Rev CAGR 5Y', value: `${summary.revenueCAGR5Y}%` },
            { label: 'Promoter %', value: summary.promoterHolding > 0 ? `${summary.promoterHolding}%` : '—' },
          ].map(m => (
            <div key={m.label} className="card-padded text-center">
              <p className="label mb-1">{m.label}</p>
              <p className="text-lg font-bold text-gray-900 dark:text-gray-100">{m.value}</p>
            </div>
          ))}
        </div>
        <div className="card-padded text-center text-sm text-gray-500 dark:text-gray-400">
          Deep analysis (financials, DCF, competitors, AI insights) available for TCS, HDFCBANK, RELIANCE, SUNPHARMA, HINDUNILVR, MARUTI, BAJFINANCE.
          Live financial data fetched automatically when the Python service is running.
        </div>
      </div>
    )
  }

  const sections = [
    'Overview', 'Financials', 'Ratios', 'Competitors',
    'Growth Drivers', 'Risks', 'Valuation', 'Outlook',
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Section jump links */}
      <nav className="flex flex-wrap gap-2 mb-8 pb-4 border-b border-gray-200 dark:border-gray-800">
        {sections.map(s => (
          <a key={s} href={`#${s.toLowerCase().replace(' ', '-')}`}
            className="text-xs px-3 py-1.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors font-medium">
            {s}
          </a>
        ))}
      </nav>

      <div className="space-y-10">
        <Section title="Company Overview" id="overview">
          <CompanyOverview stock={stock} />
        </Section>

        <Section title="Financial Performance (5 Years)" id="financials">
          <RevenueChartWrapper financials={stock.financials} />
        </Section>

        <Section title="Profitability & Return Ratios" id="ratios">
          <RatiosGrid ratios={stock.ratios} balanceSheet={stock.balanceSheet} />
        </Section>

        <Section title="Competitor Analysis" id="competitors">
          <CompetitorTable symbol={stock.symbol} competitors={stock.competitors} />
        </Section>

        {stock.growthDrivers.length > 0 && (
          <Section title="Growth Drivers" id="growth-drivers">
            <GrowthDrivers drivers={stock.growthDrivers} />
          </Section>
        )}

        {(stock.risks.regulatory || stock.risks.competitive) && (
          <Section title="Risk Analysis" id="risks">
            <RiskAnalysis risks={stock.risks} />
          </Section>
        )}

        <Section title="Valuation Analysis" id="valuation">
          <ValuationCard valuation={stock.valuation} currentPrice={stock.currentPrice} />
        </Section>

        {(stock.longTermOutlook || stock.replacementStocks.length > 0) && (
          <Section title="Long Term Outlook & Alternatives" id="outlook">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <LongTermOutlook text={stock.longTermOutlook} />
              <ReplacementStocks stocks={stock.replacementStocks} />
            </div>
          </Section>
        )}
      </div>
    </div>
  )
}

export function generateStaticParams() {
  // Pre-render the 7 deeply-analyzed stocks; all others rendered on-demand
  return ['TCS', 'HDFCBANK', 'RELIANCE', 'SUNPHARMA', 'HINDUNILVR', 'MARUTI', 'BAJFINANCE'].map(s => ({ symbol: s }))
}

// Allow any valid NSE symbol to be rendered on demand (ISR)
export const dynamicParams = true
