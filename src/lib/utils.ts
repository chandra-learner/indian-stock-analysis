import { clsx, type ClassValue } from 'clsx'

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

/** Format a number as Indian currency (₹) */
export function formatCurrency(value: number, compact = false): string {
  if (compact) {
    if (value >= 100000) return `₹${(value / 100000).toFixed(2)}L Cr`
    if (value >= 1000) return `₹${(value / 1000).toFixed(1)}K Cr`
    return `₹${value.toLocaleString('en-IN')} Cr`
  }
  return `₹${value.toLocaleString('en-IN')}`
}

/** Format market cap in Cr with L/T suffixes */
export function formatMarketCap(crores: number): string {
  if (crores >= 100000) return `₹${(crores / 100000).toFixed(2)}L Cr`
  if (crores >= 1000) return `₹${(crores / 1000).toFixed(1)}K Cr`
  return `₹${crores.toLocaleString('en-IN')} Cr`
}

/** Format a percentage with sign and color class */
export function formatPercent(value: number, decimals = 2): string {
  const sign = value >= 0 ? '+' : ''
  return `${sign}${value.toFixed(decimals)}%`
}

/** Return Tailwind color classes based on positive/negative value */
export function colorClass(value: number, inverse = false): string {
  const positive = inverse ? value < 0 : value >= 0
  return positive
    ? 'text-emerald-600 dark:text-emerald-400'
    : 'text-rose-600 dark:text-rose-400'
}

/** Return bg color class for badge */
export function bgColorClass(value: number, inverse = false): string {
  const positive = inverse ? value < 0 : value >= 0
  return positive
    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400'
    : 'bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-400'
}

/** Risk level color */
export function riskColor(level: 'Low' | 'Medium' | 'High'): string {
  return {
    Low: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950 dark:text-emerald-400',
    Medium: 'text-amber-600 bg-amber-50 dark:bg-amber-950 dark:text-amber-400',
    High: 'text-rose-600 bg-rose-50 dark:bg-rose-950 dark:text-rose-400',
  }[level]
}

/** Infer risk level from text */
export function inferRiskLevel(text: string): 'Low' | 'Medium' | 'High' {
  const lower = text.toLowerCase()
  if (lower.startsWith('low')) return 'Low'
  if (lower.startsWith('medium') || lower.startsWith('moderate')) return 'Medium'
  return 'High'
}

export function formatNumber(n: number, decimals = 1): string {
  return n.toLocaleString('en-IN', { maximumFractionDigits: decimals })
}

/** Parse a screener query string into filter conditions */
export function parseScreenerQuery(query: string) {
  const fieldMap: Record<string, string> = {
    'market cap': 'marketCap',
    'marketcap': 'marketCap',
    'pe': 'peRatio',
    'p/e': 'peRatio',
    'pe ratio': 'peRatio',
    'roce': 'roce',
    'roe': 'roe',
    'debt to equity': 'debtToEquity',
    'debt/equity': 'debtToEquity',
    'd/e': 'debtToEquity',
    'revenue growth': 'revenueGrowthYoY',
    'sales growth': 'revenueGrowthYoY',
    'revenue cagr': 'revenueCAGR5Y',
    'promoter holding': 'promoterHolding',
    'promoter': 'promoterHolding',
    'price': 'currentPrice',
  }

  const conditions: Array<{ field: string; op: string; value: number }> = []
  const parts = query.split(/\band\b/i)

  for (const part of parts) {
    const match = part.trim().match(/^(.+?)\s*(>=|<=|>|<|=)\s*([\d.]+)$/)
    if (!match) continue
    const [, rawField, op, rawVal] = match
    const fieldKey = fieldMap[rawField.trim().toLowerCase()] || rawField.trim()
    conditions.push({ field: fieldKey, op, value: parseFloat(rawVal) })
  }

  return conditions
}
