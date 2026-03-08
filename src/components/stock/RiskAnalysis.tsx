import type { Risks } from '@/types/stock'
import { inferRiskLevel, riskColor } from '@/lib/utils'

function RiskCard({ title, text }: { title: string; text: string }) {
  if (!text) return null
  const level = inferRiskLevel(text)
  return (
    <div className="card-padded">
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200">{title}</h4>
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${riskColor(level)}`}>{level}</span>
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{text}</p>
    </div>
  )
}

export default function RiskAnalysis({ risks }: { risks: Risks }) {
  const anyData = risks.regulatory || risks.debt || risks.competitive || risks.management
  if (!anyData) return null

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <RiskCard title="⚖️ Regulatory Risk" text={risks.regulatory} />
      <RiskCard title="💳 Debt Risk" text={risks.debt} />
      <RiskCard title="⚔️ Competitive Risk" text={risks.competitive} />
      <RiskCard title="👔 Management Risk" text={risks.management} />
    </div>
  )
}
