export interface FinancialHistory {
  years: string[]
  revenue: number[]
  netProfit: number[]
  ebitda: number[]
  ebitdaMargin: number[]
  roe: number[]
  roce: number[]
}

export interface Ratios {
  roe: number
  roce: number
  operatingMargin: number
  netProfitMargin: number
  debtToEquity: number
  interestCoverage: number
  currentRatio: number
  peg: number
  evEbitda: number
  pbRatio: number
}

export interface BalanceSheet {
  totalDebt: number
  cashEquivalents: number
  totalAssets: number
  totalEquity: number
  operatingCashFlow: number
  freeCashFlow: number
  workingCapital: number
}

export interface Competitor {
  symbol: string
  name: string
  revenue: number
  marketCap: number
  pe: number
  roe: number
  debtToEquity: number
}

export interface Valuation {
  pe: number
  sectorPE: number
  evEbitda: number
  peg: number
  dcfValue: number
  fairValueLow: number
  fairValueHigh: number
}

export interface Risks {
  regulatory: string
  debt: string
  competitive: string
  management: string
}

export interface ReplacementStock {
  symbol: string
  name: string
  reason: string
}

export interface StockData {
  symbol: string
  name: string
  sector: string
  industry: string
  exchange: 'NSE' | 'BSE'
  currentPrice: number
  priceOneYearAgo: number
  marketCap: number       // in Crores INR
  peRatio: number
  sectorPE: number
  promoterHolding: number // percentage
  description: string
  financials: FinancialHistory
  ratios: Ratios
  balanceSheet: BalanceSheet
  competitors: Competitor[]
  revenueGrowthYoY: number
  profitGrowthYoY: number
  revenueCAGR5Y: number
  valuation: Valuation
  risks: Risks
  growthDrivers: string[]
  longTermOutlook: string
  replacementStocks: ReplacementStock[]
}

export interface StockSummary {
  symbol: string
  name: string
  sector: string
  currentPrice: number
  priceOneYearAgo: number
  oneYearReturn: number
  marketCap: number
  peRatio: number
  sectorPE: number
  revenueGrowthYoY: number
  roce: number
  roe: number
  debtToEquity: number
  promoterHolding: number
  revenueCAGR5Y: number
}

export interface SectorData {
  sector: string
  stocks: StockSummary[]
  avgPE: number
  avgROCE: number
  topPerformer: string
}

export type Sector =
  | 'IT'
  | 'Banking'
  | 'Pharma'
  | 'FMCG'
  | 'Auto'
  | 'Energy'
  | 'Finance'
  | 'Consumer'
  | 'Metals'
  | 'Cement'
