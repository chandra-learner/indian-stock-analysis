'use client'

import { AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts'

interface Props {
  years: string[]
  ebitdaMargin: number[]
}

export default function MarginChart({ years, ebitdaMargin }: Props) {
  const data = years.map((y, i) => ({ year: y, 'EBITDA Margin': ebitdaMargin[i] }))

  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="marginGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
            <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="currentColor" strokeOpacity={0.08} />
        <XAxis dataKey="year" tick={{ fontSize: 11, fill: 'currentColor' }} axisLine={false} tickLine={false} />
        <YAxis tickFormatter={v => `${v}%`} tick={{ fontSize: 11, fill: 'currentColor' }} axisLine={false} tickLine={false} width={40} />
        <Tooltip formatter={(v: number) => [`${v.toFixed(1)}%`, 'EBITDA Margin']}
          contentStyle={{ border: '1px solid #e5e7eb', borderRadius: 8, fontSize: 12 }} />
        <Area type="monotone" dataKey="EBITDA Margin" stroke="#6366f1" strokeWidth={2} fill="url(#marginGrad)" />
      </AreaChart>
    </ResponsiveContainer>
  )
}
