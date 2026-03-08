'use client'

import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, Legend } from 'recharts'

interface Props {
  years: string[]
  roe: number[]
  roce: number[]
}

export default function RatioChart({ years, roe, roce }: Props) {
  const data = years.map((y, i) => ({
    year: y,
    ROE: roe[i],
    ROCE: roce[i],
  }))

  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="currentColor" strokeOpacity={0.08} />
        <XAxis dataKey="year" tick={{ fontSize: 11, fill: 'currentColor' }} axisLine={false} tickLine={false} />
        <YAxis tickFormatter={v => `${v}%`} tick={{ fontSize: 11, fill: 'currentColor' }} axisLine={false} tickLine={false} width={40} />
        <Tooltip formatter={(v: number, name: string) => [`${v.toFixed(1)}%`, name]}
          contentStyle={{ background: 'var(--tw-bg, white)', border: '1px solid #e5e7eb', borderRadius: 8, fontSize: 12 }} />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        <Line type="monotone" dataKey="ROE" stroke="#6366f1" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
        <Line type="monotone" dataKey="ROCE" stroke="#f59e0b" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
      </LineChart>
    </ResponsiveContainer>
  )
}
