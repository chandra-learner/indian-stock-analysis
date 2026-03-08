'use client'

import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, Legend } from 'recharts'

interface Props {
  years: string[]
  revenue: number[]
  netProfit: number[]
}

const fmt = (v: number) => v >= 100000 ? `${(v / 100000).toFixed(1)}L` : v >= 1000 ? `${(v / 1000).toFixed(0)}K` : String(v)

export default function RevenueChart({ years, revenue, netProfit }: Props) {
  const data = years.map((y, i) => ({
    year: y,
    Revenue: revenue[i],
    'Net Profit': netProfit[i],
  }))

  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="currentColor" strokeOpacity={0.08} />
        <XAxis dataKey="year" tick={{ fontSize: 11, fill: 'currentColor' }} axisLine={false} tickLine={false} />
        <YAxis tickFormatter={fmt} tick={{ fontSize: 11, fill: 'currentColor' }} axisLine={false} tickLine={false} width={40} />
        <Tooltip
          formatter={(v: number, name: string) => [`₹${fmt(v)} Cr`, name]}
          contentStyle={{ background: 'var(--tw-bg, white)', border: '1px solid #e5e7eb', borderRadius: 8, fontSize: 12 }}
        />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        <Bar dataKey="Revenue" fill="#6366f1" radius={[3, 3, 0, 0]} />
        <Bar dataKey="Net Profit" fill="#10b981" radius={[3, 3, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
