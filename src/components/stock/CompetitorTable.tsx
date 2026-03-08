'use client'

import type { Competitor } from '@/types/stock'
import { formatMarketCap } from '@/lib/utils'
import Link from 'next/link'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

export default function CompetitorTable({ symbol, competitors }: { symbol: string; competitors: Competitor[] }) {
  const all = [
    ...competitors,
  ]

  const chartData = all.map(c => ({ name: c.symbol, Revenue: Math.round(c.revenue / 1000) }))

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Table */}
      <div className="card overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-800">
          <h3 className="section-title">Peer Comparison</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-800/50">
              <tr>
                {['Company', 'Revenue', 'MCap', 'P/E', 'ROE', 'D/E'].map(h => (
                  <th key={h} className="table-th">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {all.map(c => (
                <tr key={c.symbol} className="table-row">
                  <td className="table-td">
                    <Link href={`/stock/${c.symbol}`} className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
                      {c.symbol}
                    </Link>
                    <div className="text-xs text-gray-500 dark:text-gray-500">{c.name}</div>
                  </td>
                  <td className="table-td">{formatMarketCap(c.revenue)}</td>
                  <td className="table-td">{formatMarketCap(c.marketCap)}</td>
                  <td className="table-td">{c.pe}x</td>
                  <td className={`table-td font-medium ${c.roe >= 15 ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-700 dark:text-gray-300'}`}>{c.roe}%</td>
                  <td className={`table-td ${c.debtToEquity > 1 ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'}`}>{c.debtToEquity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Chart */}
      <div className="card-padded">
        <h3 className="section-title mb-4">Revenue Comparison (₹000 Cr)</h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={chartData} layout="vertical" margin={{ left: 10, right: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="currentColor" strokeOpacity={0.08} horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={60} />
            <Tooltip formatter={(v: number) => [`₹${v}K Cr`, 'Revenue']} contentStyle={{ borderRadius: 8, fontSize: 12 }} />
            <Bar dataKey="Revenue" fill="#6366f1" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
